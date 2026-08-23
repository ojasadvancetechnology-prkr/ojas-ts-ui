const MAX_LENGTHS = { name: 120, company: 160, email: 254, phone: 50, subject: 160, message: 5000 };

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

function text(value) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
  }[character]));
}

function validate(payload) {
  const enquiry = Object.fromEntries(Object.keys(MAX_LENGTHS).map((key) => [key, text(payload[key])]));
  if (!enquiry.name || !enquiry.subject || !enquiry.email) return null;
  if (Object.entries(MAX_LENGTHS).some(([key, maximum]) => enquiry[key].length > maximum)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) return null;
  return enquiry;
}

function enquiryHtml({ name, company, email, phone, subject, message, referer }) {
  const sentAt = new Date().toUTCString();
  const safe = (s) => escapeHtml(s || "—");

  const html = `
  <!doctype html>
  <html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <style>
      body { margin:0; padding:0; background-color:#f3f4f6; }
      .wrapper { width:100%; table-layout:fixed; background-color:#f3f4f6; padding:20px 0; }
      .main { background:#ffffff; margin:0 auto; width:680px; border-radius:6px; overflow:hidden; }
      .padding { padding:20px; font-family: Arial, Helvetica, sans-serif; color:#111827; }
      .h { font-size:18px; font-weight:700; margin-bottom:8px; color:#111827; }
      .muted { color:#6b7280; font-size:13px; margin-bottom:12px; }
      .row { padding:8px 0; border-bottom:1px solid #eef2f6; }
      .label { display:block; font-weight:600; color:#0f172a; font-size:13px; margin-bottom:4px; }
      .value { font-size:14px; color:#0f172a; white-space:pre-wrap; word-wrap:break-word; }
      .footer { padding:12px 20px; font-size:12px; color:#6b7280; background:#fafafa; }
      @media only screen and (max-width:700px){ .main{ width:92% !important; } }
    </style>
  </head>
  <body>
    <center class="wrapper">
      <table role="presentation" class="main" cellpadding="0" cellspacing="0" width="680">
        <tr>
          <td class="padding" style="padding:20px;">
            <div class="h">New enquiry from your website</div>
            <div class="muted">Received: ${sentAt}</div>

            <div class="row">
              <span class="label">Name</span>
              <div class="value">${safe(name)}</div>
            </div>

            <div class="row">
              <span class="label">Email</span>
              <div class="value">${safe(email)}</div>
            </div>

            <div class="row">
              <span class="label">Phone</span>
              <div class="value">${safe(phone)}</div>
            </div>

            <div class="row">
              <span class="label">Subject</span>
              <div class="value">${safe(subject)}</div>
            </div>

            <div class="row" style="border-bottom:none;">
              <span class="label">Message</span>
              <div class="value">${safe(message)}</div>
            </div>
          </td>
        </tr>
        <tr>
          <td class="footer">
            Referrer: ${safe(referer)}
          </td>
        </tr>
      </table>
    </center>
  </body>
  </html>
  `;

  const text = [
    'New enquiry from your website',
    `Received: ${sentAt}`,
    '',
    `Name: ${safe(name)}`,
    `Email: ${safe(email)}`,
    `Phone: ${safe(phone)}`,
    `Subject: ${safe(subject)}`,
    '',
    'Message:',
    safe(message),
    '',
    `Referrer: ${safe(referer)}`
  ].join('\n');

  return { html, text };
}

function productionEnquiryHtml({ name, company, email, phone, subject, message, referer }) {
  const sentAt = new Date().toUTCString();
  const safe = (value) => escapeHtml(value || "—");
  const label = "font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:16px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#6f818c;";
  const value = "margin:4px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:22px;color:#102a3b;word-break:break-word;";
  const html = `<!doctype html><html lang="en"><body style="margin:0;padding:0;background:#f3f6f8;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f3f6f8;"><tr><td align="center" style="padding:32px 16px;"><table role="presentation" width="680" cellspacing="0" cellpadding="0" border="0" style="width:680px;max-width:100%;background:#ffffff;border:1px solid #dce5e9;">
<tr><td style="padding:24px 32px;background:#061a2a;border-bottom:3px solid #18d8ee;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td style="font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:28px;font-weight:bold;letter-spacing:4px;color:#18d8ee;">OJAS</td><td align="right" style="${label}color:#a7bdc8;">Website notification</td></tr></table></td></tr>
<tr><td style="padding:32px 32px 16px;"><h1 style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:30px;color:#102a3b;">New Website Enquiry</h1><p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:21px;color:#617583;">A new enquiry was submitted through the OJAS website.</p></td></tr>
<tr><td style="padding:8px 32px 16px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td width="50%" valign="top" style="padding:0 12px 18px 0;"><p style="${label}">Name</p><p style="${value}">${safe(name)}</p></td><td width="50%" valign="top" style="padding:0 0 18px 12px;"><p style="${label}">Company</p><p style="${value}">${safe(company)}</p></td></tr><tr><td width="50%" valign="top" style="padding:0 12px 8px 0;"><p style="${label}">Email</p><p style="${value}"><a href="mailto:${safe(email)}" style="color:#087f95;text-decoration:none;">${safe(email)}</a></p></td><td width="50%" valign="top" style="padding:0 0 8px 12px;"><p style="${label}">Phone</p><p style="${value}">${safe(phone)}</p></td></tr></table></td></tr>
<tr><td style="padding:16px 32px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#e8fbfd;border-left:4px solid #18d8ee;"><tr><td style="padding:16px 18px;"><p style="${label}color:#087f95;">Subject / interest</p><p style="margin:5px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:17px;line-height:24px;font-weight:bold;color:#102a3b;">${safe(subject)}</p></td></tr></table></td></tr>
<tr><td style="padding:8px 32px 32px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #dce5e9;background:#fafcfd;"><tr><td style="padding:18px;"><p style="${label}">Message</p><p style="margin:8px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:23px;color:#263e4d;white-space:pre-wrap;word-break:break-word;">${safe(message)}</p></td></tr></table></td></tr>
<tr><td style="padding:18px 32px;background:#f3f6f8;border-top:1px solid #dce5e9;"><p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#617583;">Submitted ${safe(sentAt)} &middot; Source: ${safe(referer)}</p><p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#617583;">OJAS &mdash; Continuous innovation for systems that sense, think, act and evolve.</p></td></tr>
</table></td></tr></table></body></html>`;
  const text = ["New Website Enquiry", `Submitted: ${sentAt}`, `Source: ${referer || "OJAS website"}`, "", `Name: ${name}`, `Company: ${company || "-"}`, `Email: ${email}`, `Phone: ${phone || "-"}`, `Subject: ${subject}`, "", "Message:", message || "-"].join("\n");
  return { html, text };
}

export async function onRequestPost({ request, env }) {
  // Log presence of required environment variables (do NOT print secret values)
  try {
    const envPresence = {
      RESEND_API_KEY: Boolean(env.RESEND_API_KEY),
      RESEND_FROM_EMAIL: Boolean(env.RESEND_FROM_EMAIL),
      RESEND_TO_EMAIL: Boolean(env.RESEND_TO_EMAIL),
      SUPABASE_URL: Boolean(env.SUPABASE_URL),
      SUPABASE_SECRET_KEY: Boolean(env.SUPABASE_SECRET_KEY),
    };
    console.info("Contact function env presence:", envPresence);
  } catch (e) {
    console.warn("Could not read env presence: ", e && e.message);
  }

  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL || !env.RESEND_TO_EMAIL) {
    console.error("Required contact-form secrets are not configured (missing RESEND_* or FROM/TO)");
    return json({ error: "Email service is not configured" }, 503);
  }

  let payload;
  try {
    payload = await request.json();
    // Safe payload summary for debugging (avoid printing full user content or secrets)
    const payloadSummary = {
      keys: Object.keys(payload || {}),
      nameLength: payload && payload.name ? String(payload.name).length : 0,
      emailPresent: Boolean(payload && payload.email),
      subjectPresent: Boolean(payload && payload.subject),
      messageLength: payload && payload.message ? String(payload.message).length : 0,
    };
    console.info("Contact payload summary:", payloadSummary);
  } catch (err) {
    console.error("Failed to parse request body:", err && err.message);
    return json({ error: "Invalid request body" }, 400);
  }
  const enquiry = validate(payload);
  if (!enquiry) return json({ error: "Please provide valid contact details" }, 400);

  const emailContent = productionEnquiryHtml({
    ...enquiry,
    referer: request.headers.get("Referer") || "OJAS website",
  });
  const emailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "User-Agent": "ojas-website/1.0",
    },
    body: JSON.stringify({
      from: env.RESEND_FROM_EMAIL,
      to: [env.RESEND_TO_EMAIL],
      reply_to: enquiry.email,
      subject: `Website enquiry: ${enquiry.subject}`,
      html: emailContent.html,
      text: emailContent.text,
    }),
  });
  if (!emailResponse.ok) {
    console.error("Resend rejected an enquiry", await emailResponse.text());
    return json({ error: "Unable to send your enquiry right now" }, 502);
  }

  const databaseResponse = await fetch(`${env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/contact_enquiries`, {
    method: "POST",
    headers: {
      apikey: env.SUPABASE_SECRET_KEY,
      Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(enquiry),
  });
  if (!databaseResponse.ok) console.error("Supabase could not store an enquiry", await databaseResponse.text());

  return json({ message: "Enquiry sent" }, 202);
}
