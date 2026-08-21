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
  if (!enquiry.name || !enquiry.subject || !enquiry.message || !enquiry.email) return null;
  if (Object.entries(MAX_LENGTHS).some(([key, maximum]) => enquiry[key].length > maximum)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) return null;
  return enquiry;
}

function enquiryHtml(enquiry) {
  const rows = [
    ["Name", enquiry.name], ["Company", enquiry.company || "Not provided"],
    ["Email", enquiry.email], ["Phone", enquiry.phone || "Not provided"], ["Interest", enquiry.subject],
  ].map(([label, value]) => `<tr><th align="left" style="padding:6px 12px 6px 0">${escapeHtml(label)}</th><td style="padding:6px 0">${escapeHtml(value)}</td></tr>`).join("");
  return `<h2>New OJAS website enquiry</h2><table>${rows}</table><h3>Message</h3><p style="white-space:pre-wrap">${escapeHtml(enquiry.message)}</p>`;
}

export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL || !env.RESEND_TO_EMAIL || !env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) {
    console.error("Required contact-form secrets are not configured");
    return json({ error: "Email service is not configured" }, 503);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid request body" }, 400);
  }
  const enquiry = validate(payload);
  if (!enquiry) return json({ error: "Please provide valid contact details" }, 400);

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
      html: enquiryHtml(enquiry),
      text: `New OJAS website enquiry\n\nName: ${enquiry.name}\nCompany: ${enquiry.company || "Not provided"}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone || "Not provided"}\nInterest: ${enquiry.subject}\n\nMessage:\n${enquiry.message}`,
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
