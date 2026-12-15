const grouped = (value: string) => value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export function splitMoney(amount: number) {
  const [whole, cents] = Math.abs(amount).toFixed(2).split('.');
  return { whole: grouped(whole), cents };
}

export function formatMoney(amount: number, options: { sign?: 'auto' | 'always' | 'never' } = {}) {
  const { whole, cents } = splitMoney(amount);
  const sign = options.sign ?? 'auto';
  const prefix = amount < 0 && sign !== 'never' ? '−' : sign === 'always' && amount > 0 ? '+' : '';
  return `${prefix}$${whole}.${cents}`;
}

export const toCents = (amount: number) => Math.round(amount * 100);
export const fromCents = (cents: number) => cents / 100;

/** The API keeps what a credit card owes as a negative balance. */
export const debtToBalance = (owed: number) => (owed === 0 ? 0 : -Math.abs(owed));

export function parseAmount(text: string) {
  const cleaned = text.replace(/[^\d.,]/g, '').replace(',', '.');
  if (!cleaned) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? Math.round(value * 100) / 100 : null;
}
