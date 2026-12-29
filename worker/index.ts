/**
 * Cloudflare Worker for theghglass.com.
 *
 * Static files (the Astro build in ./dist) are served by the ASSETS binding; `_redirects` and `_headers`
 * in public/ are applied by Cloudflare before this script runs. The script only handles what static
 * hosting can't: form submissions.
 *
 * Every site form posts to /thank-you/ with a hidden `form-name` field and a `bot-field` honeypot.
 * Submissions are forwarded to FORM_WEBHOOK_URL and the visitor is redirected to the thank-you page:
 * - a Google Apps Script web app (script.google.com) gets JSON with photos base64-encoded, plus
 *   FORM_WEBHOOK_SECRET — see google-apps-script/form-email.gs, which emails it from the business's
 *   Google account;
 * - any other endpoint (Formspree, Make, Zapier, a CRM…) gets the original multipart form.
 *
 * Enquiry forms (not the newsletter) can also go to the JobFlow CRM as a new lead, on top of the email
 * above, once JOBFLOW_LEADS_URL and JOBFLOW_FORM_KEY are set. JobFlow is still being tested, so by default
 * only submissions whose email or phone is listed in JOBFLOW_ALLOW_ONLY are sent there; real customers'
 * enquiries keep going by email only until JOBFLOW_SEND_ALL is set to "true".
 */

interface Env {
  ASSETS: Fetcher;
  /** Where form submissions are delivered. Set with `wrangler secret put FORM_WEBHOOK_URL`. */
  FORM_WEBHOOK_URL?: string;
  /** Shared secret sent to the Apps Script so strangers can't use it to send mail. */
  FORM_WEBHOOK_SECRET?: string;
  /** JobFlow's website form address, e.g. https://…/api/public/leads. */
  JOBFLOW_LEADS_URL?: string;
  /** The business's JobFlow website form key (Settings → Website form). Secret. */
  JOBFLOW_FORM_KEY?: string;
  /** Comma-separated emails and/or phone numbers whose submissions go to JobFlow while testing. Secret. */
  JOBFLOW_ALLOW_ONLY?: string;
  /** "true" sends every enquiry to JobFlow. Only set this once JobFlow holds the real business. */
  JOBFLOW_SEND_ALL?: string;
}

/** Forms that are enquiries (everything except the newsletter). */
const JOBFLOW_FORMS = new Set(['estimate', 'quick-estimate', 'service-estimate', 'repair-quote', 'contact', 'product-quote']);

const FORM_PATH = '/thank-you/';
/** Apps Script and Gmail cap a message's attachments at 25 MB; base64 adds a third, so stay well under. */
const MAX_ATTACHMENT_BYTES = 15 * 1024 * 1024;

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === 'POST' && (url.pathname === FORM_PATH || url.pathname === '/thank-you')) {
      return handleForm(request, env, ctx, url);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

async function handleForm(request: Request, env: Env, ctx: ExecutionContext, url: URL): Promise<Response> {
  const thankYou = Response.redirect(new URL(FORM_PATH, url).href, 303);

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return new Response('Invalid form submission', { status: 400 });
  }

  // Honeypot filled in: a bot. Pretend it worked.
  if (data.get('bot-field')) return thankYou;

  const form = String(data.get('form-name') ?? 'unknown');
  // The thank-you URL names the form (/thank-you/?form=estimate) so Google Tag Manager can tell
  // estimate requests from newsletter sign-ups. Bots (above) get the plain URL and aren't counted.
  const thankYouForForm = /^[a-z-]{1,40}$/.test(form)
    ? Response.redirect(`${new URL(FORM_PATH, url).href}?form=${form}`, 303)
    : thankYou;
  data.delete('bot-field');
  data.set('submitted_at', new Date().toISOString());
  data.set('page', request.headers.get('referer') ?? '');

  // Independent of the email below: a JobFlow failure never stops the email, and vice versa.
  if (JOBFLOW_FORMS.has(form)) ctx.waitUntil(sendToJobFlow(data, form, env));

  if (!env.FORM_WEBHOOK_URL) {
    console.error(`Form "${form}" received but FORM_WEBHOOK_URL is not set; submission not delivered.`, Object.fromEntries(
      [...data.entries()].filter(([, v]) => typeof v === 'string'),
    ));
    return thankYouForForm;
  }

  const toAppsScript = new URL(env.FORM_WEBHOOK_URL).hostname === 'script.google.com';
  if (toAppsScript && !env.FORM_WEBHOOK_SECRET) {
    console.error(`Form "${form}": FORM_WEBHOOK_SECRET is not set, so the Apps Script will reject this submission.`);
  }
  ctx.waitUntil(
    (toAppsScript
      ? toJson(data, env.FORM_WEBHOOK_SECRET ?? '').then((body) =>
          fetch(env.FORM_WEBHOOK_URL!, { method: 'POST', body, headers: { 'Content-Type': 'application/json' } }),
        )
      : fetch(env.FORM_WEBHOOK_URL, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
    )
      .then(async (res) => {
        if (!res.ok) {
          console.error(`Form "${form}" webhook returned ${res.status}: ${(await res.text()).slice(0, 300)}`);
          return;
        }
        if (!toAppsScript) return;
        // Apps Script answers 200 even when the script rejects the request or throws (e.g. no mail
        // permission), so check what it actually said.
        const text = await res.text();
        let reply: { ok?: boolean; error?: string } | null = null;
        try {
          reply = JSON.parse(text);
        } catch {}
        if (reply?.ok) console.log(`Form "${form}" emailed.`);
        else if (reply) console.error(`Form "${form}" rejected by the Apps Script: ${reply.error ?? text.slice(0, 300)}`);
        else console.error(`Form "${form}": unexpected Apps Script reply (wrong URL, access not "Anyone", or a script error): ${describeHtml(text)}`);
      })
      .catch((err) => console.error(`Form "${form}" webhook failed`, err)),
  );
  return thankYouForForm;
}

/** Send an enquiry to JobFlow as a new lead, if JobFlow is set up and this submission is allowed. */
async function sendToJobFlow(data: FormData, form: string, env: Env): Promise<void> {
  if (!env.JOBFLOW_LEADS_URL || !env.JOBFLOW_FORM_KEY) {
    console.log(`Form "${form}": not sent to JobFlow (JOBFLOW_LEADS_URL or JOBFLOW_FORM_KEY is not set).`);
    return;
  }
  const text = (k: string) => {
    const v = data.getAll(k).filter((x): x is string => typeof x === 'string' && x.trim() !== '');
    return v.map((x) => x.trim()).join(', ');
  };
  const email = text('email').toLowerCase();
  const phoneDigits = text('phone').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');

  if (env.JOBFLOW_SEND_ALL !== 'true') {
    const allowed = (env.JOBFLOW_ALLOW_ONLY ?? '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
    const match = allowed.some((a) =>
      a.includes('@') ? a === email : phoneDigits !== '' && a.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '') === phoneDigits,
    );
    if (!match) {
      // Testing: only the owner's own submissions go to JobFlow. Never log the email or phone.
      const why = allowed.length ? 'its email and phone are not on JOBFLOW_ALLOW_ONLY' : 'JOBFLOW_ALLOW_ONLY is empty';
      console.log(`Form "${form}": not sent to JobFlow while testing (${why}; JOBFLOW_SEND_ALL is not "true").`);
      return;
    }
  }

  // Core fields go in their own JobFlow fields; everything else the form asked becomes lines of the message.
  const core = new Set(['form-name', 'name', 'phone', 'email', 'town', 'message', 'notes', 'need', 'sms_consent', 'submitted_at', 'page', 'photos', 'files']);
  const jobType = text('services') || text('service') || text('product') || text('project_type') || text('topic');
  const extra: string[] = [];
  for (const key of new Set(data.keys())) {
    if (core.has(key) || key === 'services' || key === 'service' || key === 'product') continue;
    const v = text(key);
    if (v) extra.push(`${key.replace(/[_-]+/g, ' ').replace(/^./, (c) => c.toUpperCase())}: ${v}`);
  }
  const uploads = [...data.getAll('photos'), ...data.getAll('files')].filter((f) => typeof f !== 'string' && f.size).length;
  if (uploads) extra.push(`${uploads} photo${uploads === 1 ? '' : 's'} attached to the office email`);
  const message = [text('message') || text('notes') || text('need'), ...extra].filter(Boolean).join('\n');

  const body = {
    name: text('name'),
    phone: text('phone'),
    email,
    town: text('town'),
    service: jobType,
    message,
    source: 'Website',
    sms_consent: text('sms_consent') ? 'yes' : '',
  };
  try {
    const res = await fetch(env.JOBFLOW_LEADS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.JOBFLOW_FORM_KEY}` },
      body: JSON.stringify(body),
    });
    if (res.ok) console.log(`Form "${form}" sent to JobFlow.`);
    else console.error(`Form "${form}": JobFlow answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
  } catch (err) {
    console.error(`Form "${form}": could not reach JobFlow`, err);
  }
}

/**
 * JSON for the Apps Script: text fields in form order (repeated names, like the service checkboxes,
 * become arrays) and uploads as base64. Uploads past the size cap are listed by name instead.
 */
async function toJson(data: FormData, secret: string): Promise<string> {
  const fields: Record<string, string | string[]> = {};
  const files: Array<{ name: string; type: string; data: string }> = [];
  const skipped: string[] = [];
  let bytes = 0;
  for (const [key, value] of data.entries()) {
    if (typeof value !== 'string') {
      if (!value.size) continue;
      if (bytes + value.size > MAX_ATTACHMENT_BYTES) {
        skipped.push(value.name);
        continue;
      }
      bytes += value.size;
      files.push({ name: value.name, type: value.type || 'application/octet-stream', data: base64(await value.arrayBuffer()) });
      continue;
    }
    const prev = fields[key];
    fields[key] = prev === undefined ? value : [...(Array.isArray(prev) ? prev : [prev]), value];
  }
  if (skipped.length) fields['files_not_attached (too large)'] = skipped.join(', ');
  return JSON.stringify({ secret, fields, files });
}

function base64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

/** The useful part of an HTML error page: its title or first error-looking line. */
function describeHtml(html: string): string {
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim();
  const error = html.match(/<div[^>]*>([^<]*(?:Error|Exception|authoriz|permission)[^<]*)<\/div>/i)?.[1]?.trim();
  return [title, error].filter(Boolean).join(' — ').slice(0, 300) || html.replace(/\s+/g, ' ').slice(0, 300);
}
