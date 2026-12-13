import { siteConfig } from '../config/site';

export const whatsappEnabled = () => siteConfig.whatsapp.enabled;

/** Builds an official wa.me link. Returns '' when no valid number is configured. */
export function buildWhatsAppUrl(message: string): string {
  if (!siteConfig.whatsapp.enabled) return '';
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
