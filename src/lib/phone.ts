export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('503')) return `+503 ${digits.slice(3, 7)} ${digits.slice(7)}`;
  return digits ? `+${digits}` : raw;
}

/**
 * A number someone typed, as E.164. Eight digits are a Salvadoran number; anything else needs its country code with a
 * plus sign in front.
 */
export function toE164(raw: string): string | null {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, '');
  if (!trimmed.startsWith('+') && digits.length === 8 && /^[267]/.test(digits)) return `+503${digits}`;
  if (trimmed.startsWith('+') && digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  if (digits.length === 11 && digits.startsWith('503')) return `+${digits}`;
  return null;
}
