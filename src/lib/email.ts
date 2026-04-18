/**
 * Resend helper — uses REST API directly (no SDK required).
 * Uses onboarding@resend.dev until the user verifies a custom domain.
 */
const RESEND_ENDPOINT = 'https://api.resend.com/emails';

export type SendArgs = {
  to: string;
  subject: string;
  html: string;
  from?: string;
};

export async function sendEmail({ to, subject, html, from }: SendArgs) {
  const apiKey = import.meta.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('[stillpoint] RESEND_API_KEY missing, skipping send');
    return { ok: false, skipped: true };
  }

  const res = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: from ?? 'Stillpoint <onboarding@resend.dev>',
      to: [to],
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error('[stillpoint] resend failed', res.status, body);
    return { ok: false, status: res.status, body };
  }

  const data = await res.json();
  return { ok: true, id: data.id };
}

export function waitlistConfirmationHtml(email: string) {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#fbf7f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#2d1b47;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#fbf7f0;padding:48px 16px;">
      <tr>
        <td align="center">
          <table width="560" cellpadding="0" cellspacing="0" style="background:#fdfbf6;border-radius:24px;padding:48px 40px;box-shadow:0 24px 48px -24px rgba(109,40,217,0.25);">
            <tr>
              <td align="center" style="padding-bottom:16px;">
                <div style="width:56px;height:56px;border-radius:9999px;background:linear-gradient(135deg,#b79dff,#6d28d9);margin:0 auto;"></div>
              </td>
            </tr>
            <tr>
              <td align="center" style="font-family:Georgia,serif;font-size:28px;line-height:1.2;color:#2c0f5e;padding-bottom:12px;">
                You're on the list
              </td>
            </tr>
            <tr>
              <td align="center" style="font-size:16px;line-height:1.6;color:#44188a;padding-bottom:24px;">
                Thank you for joining the Stillpoint waitlist. We're crafting a quieter way to meditate — one breath, one moment, one still point at a time.
              </td>
            </tr>
            <tr>
              <td align="center" style="font-size:15px;line-height:1.6;color:#5b1fb3;padding-bottom:32px;">
                We'll reach out at <strong>${email}</strong> the moment early access opens.
                In the meantime, take a slow breath in, hold, and out. You're already home.
              </td>
            </tr>
            <tr>
              <td align="center" style="font-size:13px;color:#7c53ef;padding-top:16px;border-top:1px solid #ece1ce;">
                Stillpoint · with warmth
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
