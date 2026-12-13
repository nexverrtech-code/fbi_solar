/**
 * Central site configuration.
 * Values that are not yet confirmed by the business come from environment
 * variables (see .env.example) and stay disabled/hidden until they are set.
 */

const env = import.meta.env;

const DEFAULT_SITE_URL = 'https://www.example.com';

function clean(value: string | undefined): string {
  return (value ?? '').trim();
}

const siteUrl = (clean(env.VITE_SITE_URL) || DEFAULT_SITE_URL).replace(/\/+$/, '');
const whatsappDigits = clean(env.VITE_WHATSAPP_NUMBER).replace(/\D/g, '');
const phoneNumber = clean(env.VITE_PHONE_NUMBER);

/** A WhatsApp number is valid when it is an Indian number in international form (91 + 10 digits). */
const whatsappValid = /^91[6-9]\d{9}$/.test(whatsappDigits);

export const siteConfig = {
  url: siteUrl,
  isPlaceholderDomain: siteUrl === DEFAULT_SITE_URL,
  locale: 'en_IN',
  language: 'en-IN',
  defaultOgImage: '/images/branding/og-image.png',
  googleSiteVerification: clean(env.VITE_GOOGLE_SITE_VERIFICATION),
  whatsapp: {
    number: whatsappValid ? whatsappDigits : '',
    enabled: whatsappValid,
  },
  phone: {
    display: phoneNumber,
    href: phoneNumber ? `tel:${phoneNumber.replace(/[^\d+]/g, '')}` : '',
    enabled: phoneNumber.replace(/\D/g, '').length >= 10,
  },
  /**
   * Feature switches. Projects stays off until genuine project photos and
   * details are added to src/data/projects.ts (it switches on automatically).
   */
  features: {
    embeddedMap: true,
  },
} as const;

export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path === '/' ? '/' : path}`;
}
