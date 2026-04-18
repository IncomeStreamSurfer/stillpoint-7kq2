import type { APIRoute } from 'astro';
import { supabase } from '../../lib/supabase';
import { sendEmail, waitlistConfirmationHtml } from '../../lib/email';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request }) => {
  let body: any = {};
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const referrer = typeof body.referrer === 'string' ? body.referrer.slice(0, 500) : null;
  const userAgent = typeof body.userAgent === 'string' ? body.userAgent.slice(0, 500) : null;

  if (!EMAIL_RE.test(email)) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }

  // Upsert-style: try insert, swallow unique-constraint conflict so repeat submits behave gracefully.
  const { error } = await supabase
    .from('stillpoint_waitlist')
    .insert({ email, referrer, user_agent: userAgent });

  if (error && !String(error.code ?? '').includes('23505') && !/duplicate/i.test(error.message)) {
    console.error('[waitlist] supabase insert failed', error);
    return json({ error: 'Could not save your spot. Please try again.' }, 500);
  }

  // Fire confirmation email (best-effort; don't fail signup if it bounces)
  try {
    await sendEmail({
      to: email,
      subject: "You're on the Stillpoint waitlist",
      html: waitlistConfirmationHtml(email),
    });
  } catch (e) {
    console.error('[waitlist] email send failed', e);
  }

  return json({ ok: true });
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
