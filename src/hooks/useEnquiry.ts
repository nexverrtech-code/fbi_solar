import { useCallback, useState } from 'react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { buildMailtoUrl } from '../utils/email';
import { normaliseIndianMobile } from '../utils/validation';
import { company } from '../data/company';

export type Channel = 'whatsapp' | 'email';

export interface EnquiryMessage {
  subject: string;
  /** Ordered label/value lines. Empty values are skipped. */
  fields: [string, string][];
  message: string;
  heading: string;
}

export function formatMobile(value: string) {
  return `+91 ${normaliseIndianMobile(value)}`;
}

export function composeText({ heading, fields, message }: EnquiryMessage): string {
  const lines = [`Hello ${company.shortName},`, '', heading, ''];
  for (const [label, value] of fields) if (value.trim()) lines.push(`${label}: ${value.trim()}`);
  lines.push('', 'Requirements:', message.trim(), '', 'Sent from the website enquiry form.');
  return lines.join('\n');
}

/**
 * Opens WhatsApp or the email app with a prepared message.
 * Nothing is stored or transmitted by the website itself.
 */
export function useEnquiry() {
  const [opened, setOpened] = useState<Channel | null>(null);

  const send = useCallback((channel: Channel, data: EnquiryMessage) => {
    const text = composeText(data);
    const url = channel === 'whatsapp' ? buildWhatsAppUrl(text) : buildMailtoUrl(data.subject, text);
    if (!url) return false;
    if (channel === 'whatsapp') {
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      if (!win) window.location.href = url;
    } else {
      window.location.href = url;
    }
    setOpened(channel);
    return true;
  }, []);

  return { send, opened, reset: () => setOpened(null) };
}
