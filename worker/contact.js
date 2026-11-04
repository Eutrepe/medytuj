import { CONTACT_CONSENT_TEXT, contactRequestSchema, MIN_FILL_TIME_MS } from '../src/lib/contact-form.js';

// Serwerowy pośrednik między formularzem a webhookiem n8n. Adres i token webhooka
// są sekretami Workera, więc nie trafiają do przeglądarki (docs/deploy.md, „Formularz kontaktowy”).

const MAX_BODY_BYTES = 16 * 1024;
const WEBHOOK_TIMEOUT_MS = 10_000;
// n8n pozwala nazwać nagłówek w poświadczeniu „Header Auth” dowolnie, stąd zmienna CONTACT_WEBHOOK_HEADER.
const DEFAULT_WEBHOOK_HEADER = 'Authorization';

/**
 * @param {Request} request
 * @param {Record<string, any>} env
 */
export async function handleContact(request, env) {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'method-not-allowed' }, 405, { Allow: 'POST' });
  }

  // Przeglądarka zawsze dołącza Origin do POST-a. Obcy adres to formularz z cudzej strony.
  if (!isSameOrigin(request)) {
    return json({ ok: false, error: 'forbidden' }, 403);
  }

  // Wymagany JSON: cudza strona nie wyśle go bez zapytania CORS, na które nie odpowiadamy.
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return json({ ok: false, error: 'unsupported-media-type' }, 415);
  }

  // Limit liczymy przed walidacją, żeby seria śmieciowych żądań też się w nim mieściła.
  if (env.CONTACT_RATE_LIMIT) {
    const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
    const { success } = await env.CONTACT_RATE_LIMIT.limit({ key: ip });
    if (!success) {
      return json({ ok: false, error: 'rate-limit' }, 429, { 'Retry-After': '60' });
    }
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'payload-too-large' }, 413);
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: 'invalid-request' }, 400);
  }

  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) {
    return json({ ok: false, error: 'validation', fields: fieldErrors(parsed.error.issues) }, 400);
  }

  const { fields, website, elapsedMs, submissionId } = parsed.data;

  // Botowi odpowiadamy sukcesem, żeby nie wiedział, że trafił w pułapkę.
  if (website !== '' || elapsedMs < MIN_FILL_TIME_MS) {
    console.warn('contact: zgłoszenie odrzucone jako spam', { honeypot: website !== '', elapsedMs });
    return json({ ok: true }, 200);
  }

  const url = env.CONTACT_WEBHOOK_URL?.trim();
  const token = env.CONTACT_WEBHOOK_TOKEN?.trim();
  const header = env.CONTACT_WEBHOOK_HEADER?.trim() || DEFAULT_WEBHOOK_HEADER;

  if (!url || !token) {
    // Same nazwy zmiennych, nigdy wartości.
    const missing = [!url && 'CONTACT_WEBHOOK_URL', !token && 'CONTACT_WEBHOOK_TOKEN'].filter(Boolean);
    console.error('contact: brak zmiennych środowiskowych:', missing.join(', '));
    return json({ ok: false, error: 'unavailable' }, 503);
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [header]: token },
      body: JSON.stringify(buildPayload(fields, submissionId)),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });

    if (!response.ok) {
      // Treść odpowiedzi n8n to jedyne miejsce, które mówi, dlaczego workflow odmówił.
      const detail = (await response.text()).slice(0, 500);
      console.error(`contact: webhook odpowiedział ${response.status}`, detail);
      return json({ ok: false, error: 'upstream' }, 502);
    }

    return json({ ok: true }, 200);
  } catch (error) {
    console.error('contact: nie udało się połączyć z webhookiem', error);
    return json({ ok: false, error: 'upstream' }, 502);
  }
}

/**
 * @param {{ name: string, email: string, phone: string, message: string, consent: boolean }} fields
 * @param {string} submissionId
 */
function buildPayload(fields, submissionId) {
  return {
    formId: 'contact',
    submissionId,
    submittedAt: new Date().toISOString(),
    name: fields.name,
    email: fields.email,
    phone: fields.phone,
    message: fields.message,
    // Schemat przepuszcza tylko zaznaczoną zgodę. Tekst bierzemy z kodu, nie z żądania.
    consent: fields.consent,
    consentText: CONTACT_CONSENT_TEXT,
    // Pola jednoliniowe (bez końców linii), gotowe do nagłówków maila. E-mail użytkownika idzie do Reply-To,
    // a nadawcą zostaje stały adres serwisu, inaczej mail nie przejdzie SPF i DMARC.
    subject: `Wiadomość ze strony medytuj.app: ${fields.name}`,
    replyTo: fields.email,
    // Wartości do szablonu HTML maila. Escapujemy tutaj, bo `<script>` z formularza szkodzi dopiero
    // wtedy, gdy ktoś wklei go do HTML-a bez escapowania. Szablon w n8n wstawia je bez zmian.
    html: {
      name: escapeHtml(fields.name),
      email: escapeHtml(fields.email),
      phone: escapeHtml(fields.phone),
      message: escapeHtml(fields.message).replace(/\n/g, '<br>'),
    },
  };
}

/** @param {string} value */
function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** @param {Request} request */
function isSameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

/**
 * Komunikaty błędów pól formularza, żeby przeglądarka mogła je pokazać przy polach.
 * @param {import('zod').ZodIssue[]} issues
 */
function fieldErrors(issues) {
  /** @type {Record<string, string>} */
  const fields = {};
  for (const issue of issues) {
    const [scope, name] = issue.path;
    if (scope === 'fields' && typeof name === 'string' && !(name in fields)) {
      fields[name] = issue.message;
    }
  }
  return fields;
}

/**
 * @param {unknown} body
 * @param {number} status
 * @param {Record<string, string>} [headers]
 */
export function json(body, status, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  });
}
