export const contactFieldLimits = {
  name: 120,
  company: 160,
  email: 254,
  phone: 50,
  subject: 160,
  message: 5000,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const indianMobilePattern = /^(?:91)?[6-9]\d{9}$/;

export function validateContactForm(values) {
  const payload = Object.fromEntries(
    Object.keys(contactFieldLimits).map((field) => [field, String(values[field] || "").trim()]),
  );
  const errors = {};

  if (!payload.name) errors.name = "Please enter your name.";
  else if (payload.name.length > contactFieldLimits.name) errors.name = "Name must be 120 characters or fewer.";
  if (payload.company.length > contactFieldLimits.company) errors.company = "Company must be 160 characters or fewer.";
  if (!payload.email) errors.email = "Please enter your email address.";
  else if (!emailPattern.test(payload.email)) errors.email = "Enter a valid email address.";
  else if (payload.email.length > contactFieldLimits.email) errors.email = "Email address is too long.";
  const phoneDigits = payload.phone.replace(/\D/g, "");
  if (payload.phone && !indianMobilePattern.test(phoneDigits)) errors.phone = "Enter a valid Indian mobile number, for example +91 98765 43210.";
  else if (payload.phone.length > contactFieldLimits.phone) errors.phone = "Phone number is too long.";
  if (!payload.subject) errors.subject = "Please select an area of interest.";
  if (payload.message.length > contactFieldLimits.message) errors.message = "Message must be 5,000 characters or fewer.";

  return { errors, payload };
}
