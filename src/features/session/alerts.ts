import type { PaymentAlerts } from './types';

/** The server takes from one to three days, between 0 (the same day) and 7. */
export const alertDayOptions = [0, 1, 2, 3, 5, 7];
export const MAX_ALERT_DAYS = 3;

export const alertDayLabel = (day: number) => (day === 0 ? 'El mismo día' : day === 1 ? '1 día antes' : `${day} días antes`);

const descending = (days: number[]) => [...days].sort((a, b) => b - a);

export function toggleAlertDay(days: number[], day: number) {
  if (!days.includes(day)) return days.length >= MAX_ALERT_DAYS ? days : descending([...days, day]);
  return days.length === 1 ? days : days.filter((item) => item !== day);
}

export function alertsSummary(alerts: PaymentAlerts | undefined) {
  if (!alerts) return '';
  if (!alerts.activo || alerts.dias.length === 0) return 'Apagados';
  const days = descending(alerts.dias);
  const before = days.filter((day) => day > 0);
  const parts = before.length ? [`${before.join(' y ')} ${before.length === 1 && before[0] === 1 ? 'día' : 'días'} antes`] : [];
  if (days.includes(0)) parts.push(before.length ? 'el mismo día' : 'El mismo día');
  return parts.join(' y ');
}
