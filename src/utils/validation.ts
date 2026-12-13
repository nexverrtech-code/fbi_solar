import { z } from 'zod';

// Avoid Zod's eval-based fast path so the strict Content-Security-Policy (no 'unsafe-eval') is never triggered.
z.config({ jitless: true });

/** Accepts 10-digit Indian mobile numbers, optionally prefixed with +91, 91 or 0, with spaces/dashes. */
export function normaliseIndianMobile(value: string): string {
  let digits = value.replace(/[\s\-().]/g, '');
  if (digits.startsWith('+91')) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

export const isIndianMobile = (value: string) => /^[6-9]\d{9}$/.test(normaliseIndianMobile(value));

const nameRule = z
  .string()
  .trim()
  .min(2, 'Please enter your full name.')
  .max(80, 'Please keep the name under 80 characters.')
  .regex(/^[\p{L}\p{M} .'-]+$/u, 'Please use letters only in the name.');

const mobileRule = z
  .string()
  .trim()
  .min(1, 'Please enter your mobile number.')
  .refine(isIndianMobile, 'Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8 or 9).');

const emailRule = z
  .string()
  .trim()
  .max(120, 'Please keep the email under 120 characters.')
  .refine((v) => v === '' || z.email().safeParse(v).success, 'Enter a valid email address, or leave it empty.');

const locationRule = z
  .string()
  .trim()
  .min(2, 'Please enter your city or location.')
  .max(80, 'Please keep the location under 80 characters.');

const consentRule = z.boolean().refine((v) => v === true, 'Please agree so we can contact you about your enquiry.');

export const customerTypes = ['Residential', 'Commercial', 'Industrial', 'Other'] as const;

export const enquirySchema = z.object({
  name: nameRule,
  mobile: mobileRule,
  email: emailRule,
  location: locationRule,
  product: z.string().trim().min(1, 'Please choose a product or service.'),
  customerType: z.enum(customerTypes, { message: 'Please choose a customer type.' }),
  message: z
    .string()
    .trim()
    .min(10, 'Please describe your requirement in a few words (at least 10 characters).')
    .max(1000, 'Please keep the message under 1000 characters.'),
  consent: consentRule,
});

export type EnquiryValues = z.infer<typeof enquirySchema>;

export const serviceSchema = z.object({
  name: nameRule,
  mobile: mobileRule,
  email: emailRule,
  location: locationRule,
  service: z.string().trim().min(1, 'Please choose a service category.'),
  productDetails: z.string().trim().max(150, 'Please keep this under 150 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please describe the problem or requirement (at least 10 characters).')
    .max(1000, 'Please keep the message under 1000 characters.'),
  consent: consentRule,
});

export type ServiceValues = z.infer<typeof serviceSchema>;
