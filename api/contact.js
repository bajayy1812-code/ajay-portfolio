import { personalInfo } from '../src/data/personalInfo.js';

const limits = { name: 100, email: 254, subject: 150, message: 4000 };
const emailPattern = /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/;

function json(body, status = 200, headers = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

async function POST(request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: 'Please submit from the portfolio.' }, 403);
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return json({ error: 'Invalid request format.' }, 415);
  }

  let payload;
  try {
    const body = await request.text();
    if (Buffer.byteLength(body) > 24_000) return json({ error: 'Message is too long.' }, 413);
    payload = JSON.parse(body);
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return json({ error: 'Invalid request.' }, 400);
  }

  const fields = {};
  for (const [field, max] of Object.entries(limits)) {
    const value = typeof payload[field] === 'string' ? payload[field].trim() : '';
    if (!value || value.length > max) return json({ error: 'Check the form fields and try again.' }, 400);
    fields[field] = value;
  }

  const { name, email, subject, message } = fields;
  if (!emailPattern.test(email) || /[\r\n]/.test(subject) || message.length < 10) {
    return json({ error: 'Check your email, subject and message.' }, 400);
  }
  if (payload.website || typeof payload.requestId !== 'string' ||
      !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(payload.requestId)) {
    return json({ error: 'Invalid request.' }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return json({ error: 'The form is temporarily unavailable. Please use the email address listed on this page.' }, 503);

  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `portfolio-contact/${payload.requestId}`,
      },
      body: JSON.stringify({
        from,
        to: [personalInfo.email],
        reply_to: email,
        subject: `Portfolio inquiry: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (result.ok && (await result.json()).id) return json({ sent: true });
    console.error('Contact email provider rejected request', { status: result.status });
  } catch (error) {
    console.error('Contact email request failed', { name: error.name });
  }
  return json({ error: 'Could not send your message. Please try again or use the email address listed on this page.' }, 502);
}

export default {
  fetch(request) {
    return request.method === 'POST'
      ? POST(request)
      : json({ error: 'Method not allowed.' }, 405, { Allow: 'POST' });
  },
};
