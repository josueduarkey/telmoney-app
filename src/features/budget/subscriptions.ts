import type { FixedPayment } from '@/core/api/types';
import { parseISODate } from '@/lib/dates';

const shortMonths = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

export function quincenaTitle(start: Date, end: Date) {
  return `TU QUINCENA · ${start.getDate()} AL ${end.getDate()} ${shortMonths[start.getMonth()]}`;
}

export function daysLeftLabel(days: number) {
  if (days <= 0) return 'Cierra hoy';
  if (days === 1) return 'Falta 1 día';
  return `Faltan ${days} días`;
}

export function remainingLabel(free: number) {
  return free < 0 ? 'Te pasaste por' : 'Te queda para gastar';
}

export function dueSentence(count: number, endDay: number) {
  if (count === 0) return `No tienes cobros antes del ${endDay}.`;
  if (count === 1) return `1 suscripción se cobra antes del ${endDay}.`;
  return `${count} suscripciones se cobran antes del ${endDay}.`;
}

export function incomeNote(income: number) {
  return income > 0 ? 'El ingreso es el que pusiste en Perfil.' : 'Todavía no anotaste un ingreso para esta quincena.';
}

export function shareWidths(spent: number, due: number, income: number) {
  if (income <= 0) return { spent: 0, due: 0 };
  const spentShare = Math.max(0, spent) / income;
  const dueShare = Math.max(0, due) / income;
  const sum = spentShare + dueShare;
  if (sum <= 1) return { spent: spentShare, due: dueShare };
  return { spent: spentShare / sum, due: dueShare / sum };
}

export function monthlyTotal(items: FixedPayment[]) {
  return items.reduce((sum, item) => sum + (item.monto ?? 0), 0);
}

export type SubscriptionGroup = { name: string; total: number; items: FixedPayment[] };

export function groupSubscriptions(items: FixedPayment[], nameOf: (item: FixedPayment) => string): SubscriptionGroup[] {
  const groups = new Map<string, FixedPayment[]>();
  for (const item of items) {
    const name = nameOf(item) || 'Otros';
    const list = groups.get(name) ?? [];
    list.push(item);
    groups.set(name, list);
  }
  return [...groups.entries()]
    .map(([name, group]) => ({
      name,
      total: monthlyTotal(group),
      items: group.slice().sort((a, b) => a.dia - b.dia || a.nombre.localeCompare(b.nombre, 'es')),
    }))
    .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, 'es'));
}

export function nextCharge(items: FixedPayment[]) {
  return (
    items
      .filter((item) => !item.pagado_mes && item.proximo)
      .sort((a, b) => (a.proximo ?? '').localeCompare(b.proximo ?? ''))[0] ?? null
  );
}

export function daysUntil(value: string, today = new Date()) {
  const date = parseISODate(value);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((date.getTime() - start.getTime()) / 86_400_000);
}

export function nextChargeLabel(days: number) {
  if (days < 0) {
    const count = -days;
    return `Próximo cobro · hace ${count} ${count === 1 ? 'día' : 'días'}`;
  }
  if (days === 0) return 'Próximo cobro · hoy';
  if (days === 1) return 'Próximo cobro · mañana';
  return `Próximo cobro · en ${days} días`;
}

export function nameInitial(name: string) {
  const text = name.trim();
  return text ? text.charAt(0).toLocaleUpperCase('es') : '?';
}
