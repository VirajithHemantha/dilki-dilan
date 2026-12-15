import { useParams, useSearchParams } from 'react-router-dom';

/** Names used across the invitation and in generated WhatsApp messages. */
export const COUPLE = { groom: 'Dilan', bride: 'Dilki' } as const;

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type Prefix = (typeof PREFIXES)[number];

/**
 * Combine prefix + guest name. "Dear" is a greeting style, not a title, so it
 * yields the bare name (the message itself already starts with "Dear").
 */
export function formatDisplayName(prefix: string | null | undefined, name: string): string {
  const n = name.trim().replace(/\s+/g, ' ');
  if (!n) return '';
  switch (prefix) {
    case 'Family':
      return `${n} and Family`;
    case 'Dear':
    case '':
    case null:
    case undefined:
      return n;
    default:
      return `${prefix} ${n}`;
  }
}

/** {origin}/{guestName}?prefix=… — the prefix keeps the on-site greeting correct. */
export function buildInviteLink(origin: string, prefix: string, name: string): string {
  const n = name.trim().replace(/\s+/g, ' ');
  const link = `${origin.replace(/\/$/, '')}/${encodeURIComponent(n)}`;
  return prefix && prefix !== 'Dear' ? `${link}?prefix=${encodeURIComponent(prefix)}` : link;
}

export function buildInviteMessage(displayName: string, link: string): string {
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${COUPLE.groom} & ${COUPLE.bride}`;
}

/** Guest display name from /{guest}?prefix=… (or legacy ?name=&prefix=). */
export function useGuestName(): string | null {
  const { guest } = useParams();
  const [searchParams] = useSearchParams();
  const name = guest ?? searchParams.get('name');
  if (!name) return null;
  return formatDisplayName(searchParams.get('prefix'), name) || null;
}
