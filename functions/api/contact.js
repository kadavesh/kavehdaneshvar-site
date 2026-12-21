// Cloudflare Pages Function: POST /api/contact
// Sends contact-form messages by email through Resend (https://resend.com).
// Set these in Cloudflare Pages > Settings > Variables and Secrets:
//   RESEND_API_KEY  (secret)  your Resend API key
//   CONTACT_TO                the address that receives messages
//   CONTACT_FROM   (optional) a sender on a domain verified in Resend,
//                             e.g. "Website <hello@kavehdaneshvar.com>"

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: 'The form data could not be read. Refresh the page and try again.' }, 400);
  }

  const name = String(data.name || '').trim().slice(0, 120);
  const email = String(data.email || '').trim().slice(0, 200);
  const message = String(data.message || '').trim().slice(0, 5000);

  // Honeypot: real visitors never fill this field.
  if (data.website) return json({ ok: true });

  if (!name || !message) return json({ error: 'Add your name and a message, then send again.' }, 400);
  if (!EMAIL.test(email)) return json({ error: 'Enter a valid email address so Kaveh can reply.' }, 400);

  if (!env.RESEND_API_KEY || !env.CONTACT_TO) {
    return json({ error: 'The contact form is not connected yet. Try again later.' }, 503);
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM || 'Website <onboarding@resend.dev>',
      to: [env.CONTACT_TO],
      reply_to: email,
      subject: `Website message from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    }),
  });

  if (!res.ok) {
    return json({ error: 'The message could not be sent. Try again in a few minutes.' }, 502);
  }
  return json({ ok: true });
}

export function onRequest() {
  return json({ error: 'Use POST to send a message.' }, 405);
}
