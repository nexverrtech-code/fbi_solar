import { company } from '../data/company';

/** Builds a mailto: link with an encoded subject and body. */
export function buildMailtoUrl(subject: string, body: string): string {
  // Normalise line endings to CRLF as recommended for mailto bodies.
  const crlf = body.replace(/\r?\n/g, '\r\n');
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(crlf)}`;
}
