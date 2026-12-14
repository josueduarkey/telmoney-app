import type { IncomeSource } from '@/core/api/types';

import type { PlanStatus } from './types';

const planNames: Record<string, string> = { gratis: 'Gratis', starter: 'Starter', pro: 'Pro' };

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export function daysRemaining(value: string | null | undefined, today = new Date()) {
  if (!value) return null;
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);
  const end = new Date(year, month - 1, day);
  return Math.round((end.getTime() - startOfDay(today).getTime()) / 86_400_000);
}

export function planSummary(plan: PlanStatus | null | undefined, today = new Date()) {
  const name = plan?.nivel ? (planNames[plan.nivel] ?? plan.nivel) : 'Gratis';
  const paid = daysRemaining(plan?.pagado_hasta, today);
  if (paid != null && paid >= 0) {
    return { pill: name, detail: paid === 0 ? 'Vence hoy' : `Pagado · quedan ${paid} ${paid === 1 ? 'día' : 'días'}` };
  }
  const trial = daysRemaining(plan?.prueba_hasta, today);
  if (trial != null && trial >= 0) {
    return { pill: 'Prueba', detail: trial === 0 ? 'La prueba vence hoy' : `Prueba · quedan ${trial} ${trial === 1 ? 'día' : 'días'}` };
  }
  return { pill: name, detail: 'Tu plan actual' };
}

export function mainIncome(incomes: IncomeSource[]) {
  return incomes.find((item) => item.principal && item.activa) ?? incomes.find((item) => item.activa && item.tipo === 'fijo') ?? null;
}

export function payDatesLabel(income: Pick<IncomeSource, 'frecuencia' | 'dias'> | null | undefined) {
  if (!income) return 'Sin definir';
  if (income.dias.length === 0) {
    if (income.frecuencia === 'quincenal') return '15 y fin de mes';
    if (income.frecuencia === 'mensual') return 'Fin de mes';
    return 'Sin definir';
  }
  return income.dias.map((day) => (day >= 31 ? 'fin de mes' : String(day))).join(' y ');
}

export function incomeSetting(income: Pick<IncomeSource, 'frecuencia' | 'monto' | 'mensual'> | null | undefined) {
  if (income?.frecuencia === 'quincenal' && income.monto != null) return { label: 'Ingreso por quincena', amount: income.monto };
  if (income?.mensual != null) return { label: 'Ingreso al mes', amount: income.mensual };
  if (income?.monto != null) return { label: 'Ingreso', amount: income.monto };
  return { label: 'Ingreso por quincena', amount: null };
}

export function nameInitials(name: string | null | undefined) {
  const words = (name ?? '').trim().split(/\s+/).filter(Boolean);
  const initials = words
    .slice(0, 2)
    .map((word) => word.charAt(0).toLocaleUpperCase('es'))
    .join('');
  return initials || 'T';
}
