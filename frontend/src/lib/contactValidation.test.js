import { expect, test } from "bun:test";
import { validateContactForm } from "./contactValidation";

const enquiry = {
  name: "Test Customer",
  company: "Example Company",
  email: "customer@example.com",
  subject: "Industrial Automation",
  message: "Please contact me.",
};

test("enquiry retains a visitor phone number", () => {
  const { errors, payload } = validateContactForm({ ...enquiry, phone: "+12025550100" });
  expect(errors).toEqual({});
  expect(payload.phone).toBe("+12025550100");
});

test("visitor phone remains optional", () => {
  const { errors, payload } = validateContactForm(enquiry);
  expect(errors).toEqual({});
  expect(payload.phone).toBe("");
});
