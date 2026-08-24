import {
  isPossiblePhoneNumber,
  isValidPhoneNumber,
} from "libphonenumber-js";

export const contactFieldLimits = {
  name: 120,
  company: 160,
  email: 254,
  phone: 50,
  subject: 160,
  message: 5000,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values) {
  const payload = Object.fromEntries(
    Object.keys(contactFieldLimits).map((field) => [
      field,
      String(values[field] || "").trim(),
    ]),
  );

  const errors = {};

  // NAME
  if (!payload.name) {
    errors.name = "Please enter your name.";
  } else if (payload.name.length > contactFieldLimits.name) {
    errors.name = "Name must be 120 characters or fewer.";
  }

  // COMPANY
  if (payload.company.length > contactFieldLimits.company) {
    errors.company = "Company must be 160 characters or fewer.";
  }

  // EMAIL
  if (!payload.email) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(payload.email)) {
    errors.email = "Enter a valid email address.";
  } else if (payload.email.length > contactFieldLimits.email) {
    errors.email = "Email address is too long.";
  }

  // PHONE - OPTIONAL
  if (payload.phone) {
    if (payload.phone.length > contactFieldLimits.phone) {
      errors.phone = "Phone number is too long.";
    } else if (!isPossiblePhoneNumber(payload.phone)) {
      errors.phone = "Phone number length looks incorrect.";
    } else if (!isValidPhoneNumber(payload.phone)) {
      errors.phone = "Enter a valid phone number.";
    }
  }

  // SUBJECT
  if (!payload.subject) {
    errors.subject = "Please select an area of interest.";
  }

  // MESSAGE
  if (payload.message.length > contactFieldLimits.message) {
    errors.message = "Message must be 5,000 characters or fewer.";
  }

  return { errors, payload };
}