export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('503')) return `+503 ${digits.slice(3, 7)} ${digits.slice(7)}`;
  return digits ? `+${digits}` : raw;
}
