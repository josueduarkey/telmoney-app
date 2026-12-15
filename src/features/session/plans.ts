import type { PlanPrice, PlanUsage } from './types';

export type PlanTier = 'gratis' | 'starter' | 'pro';

export type PlanOption = { tier: PlanTier; name: string; features: string[]; monthly: number | null; yearly: number | null };

const tiers: { tier: PlanTier; name: string; features: string[] }[] = [
  { tier: 'gratis', name: 'Gratis', features: ['Registrar y ver tus movimientos', 'Resumen de la semana', 'Reporte en CSV'] },
  { tier: 'starter', name: 'Plus', features: ['Más recordatorios, metas y cuentas', 'Límite de gasto semanal', 'Avisos de tu banco por correo'] },
  { tier: 'pro', name: 'Pro', features: ['Recordatorios, metas y cuentas sin límite', 'Límites por categoría', 'Detalle de tu salud financiera', 'Reportes en Excel y PDF'] },
];

const tierOf = (plan: string): PlanTier => (plan.startsWith('starter') ? 'starter' : plan === 'gratis' ? 'gratis' : 'pro');

/** Amounts always come from the server; a tier it does not list is not shown. */
export function planOptions(prices: PlanPrice[]): PlanOption[] {
  return tiers.flatMap((tier) => {
    const own = prices.filter((price) => tierOf(price.plan) === tier.tier);
    if (!own.length) return [];
    const amount = (period: PlanPrice['periodo']) => own.find((price) => price.periodo === period)?.monto ?? null;
    return [{ ...tier, monthly: amount('mes'), yearly: amount('año') }];
  });
}

const usageLabels: [keyof PlanUsage, string][] = [
  ['recordatorios', 'Recordatorios'],
  ['metas', 'Metas'],
  ['cuentas', 'Cuentas'],
  ['deudas', 'Deudas'],
];

export function usageRows(usage: PlanUsage): [string, string][] {
  return usageLabels.flatMap(([key, label]) => {
    const item = usage[key];
    if (!item) return [];
    return [[label, item.tope == null ? `${item.usados} · sin límite` : `${item.usados} de ${item.tope}`] as [string, string]];
  });
}
