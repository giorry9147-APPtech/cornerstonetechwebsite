/**
 * POST /api/contact
 *
 * Receives submissions from the BuildWithUs form. Validates input, rejects
 * obvious spam via honeypot, logs server-side, and (optionally) sends an
 * email notification through Resend.
 *
 * To enable real email delivery:
 *   1. Sign up at https://resend.com — free tier covers small volumes.
 *   2. Verify a sending domain (or use the test sender for now).
 *   3. Create a `.env.local` in the project root with:
 *        RESEND_API_KEY=re_xxxxxxxxxxxx
 *        CONTACT_EMAIL=info@cornerstonetech.nl
 *        RESEND_FROM_EMAIL=onboarding@resend.dev   # or your verified sender
 *   4. Restart the dev server.
 *
 * Without those env vars, submissions still succeed for the user but only
 * land in the server console. That's fine for development.
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { name, email, kind, kinds, message, website } = body || {};

  // Honeypot — bots fill all fields. Silently accept and drop.
  if (website && website.length > 0) {
    return Response.json({ ok: true });
  }

  // Validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Invalid email address' }, { status: 400 });
  }
  if (name.length > 200 || email.length > 200 || message.length > 5000) {
    return Response.json({ error: 'Field too long' }, { status: 400 });
  }
  if (message.trim().length < 10) {
    return Response.json({ error: 'Message too short' }, { status: 400 });
  }

  const KIND_LABELS = {
    website: 'website',
    'web-app': 'web app',
    'mobile-app': 'mobile app',
    automation: 'automation',
  };

  // Accept either an array (`kinds`) or a single value (`kind`) for backwards compat.
  const requested = Array.isArray(kinds) && kinds.length > 0 ? kinds : kind ? [kind] : [];
  const validKinds = requested.filter((k) => KIND_LABELS[k]);
  const finalKinds = validKinds.length > 0 ? validKinds : ['web-app'];
  const projectLabel = finalKinds.map((k) => KIND_LABELS[k]).join(' + ');

  // Always log on the server so submissions are never silently lost
  console.log('[Cornerstone Tech contact]', {
    name,
    email,
    kinds: finalKinds,
    messagePreview: message.slice(0, 240),
    receivedAt: new Date().toISOString(),
  });

  // Forward via Resend if configured
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    const toEmail = process.env.CONTACT_EMAIL || 'info@cornerstonetech.nl';
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';

    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          from: `Cornerstone Tech Contact <${fromEmail}>`,
          to: [toEmail],
          reply_to: email,
          subject: `New ${projectLabel} idea from ${name}`,
          text:
            `New idea submitted via cornerstone.tech\n\n` +
            `Name:    ${name}\n` +
            `Email:   ${email}\n` +
            `Type:    ${projectLabel}\n\n` +
            `Message:\n${message}\n`,
        }),
      });

      if (!resp.ok) {
        const errText = await resp.text();
        console.error('[Resend error]', resp.status, errText);
        // Still return success — we logged it; don't punish the user for a
        // misconfigured env var.
      }
    } catch (err) {
      console.error('[Resend exception]', err);
    }
  } else {
    console.warn(
      '[Cornerstone Tech] RESEND_API_KEY not set — submission was logged but no email was sent. See app/api/contact/route.js to wire up Resend.'
    );
  }

  return Response.json({ ok: true });
}
