import type { NewAccount, NewIncome } from '@/core/api/types';
import { parseAmount } from '@/lib/money';

export type Goal = 'gastos' | 'categorias' | 'quincena' | 'suscripciones' | 'ahorro';

export const goals: { id: Goal; label: string; hint: string }[] = [
  { id: 'gastos', label: 'Controlar mis gastos', hint: 'Verás cuánto llevas gastado en la quincena y en el mes.' },
  { id: 'categorias', label: 'Saber en qué se me va', hint: 'Verás tus gastos por categoría en Inicio.' },
  { id: 'quincena', label: 'Llegar bien a la quincena', hint: 'Te mostraremos cómo vas en la quincena.' },
  { id: 'suscripciones', label: 'Controlar suscripciones', hint: 'Anota tus suscripciones en Presupuesto y ve cuánto suman al mes.' },
  { id: 'ahorro', label: 'Ahorrar para algo', hint: 'Encendemos el simulador para que pruebes una compra antes de hacerla.' },
];

export type AccountKind = 'cash' | 'bank' | 'wallet';

export type AccountChoice = { id: string; name: string; kind: AccountKind; group: 'Bancos' | 'Billeteras' | 'Cooperativas y financieras' | 'Tus cuentas' };

/** The ones most people here use, shown as tiles. */
export const mainAccounts: AccountChoice[] = [
  { id: 'agricola', name: 'Banco Agrícola', kind: 'bank', group: 'Bancos' },
  { id: 'bac', name: 'BAC', kind: 'bank', group: 'Bancos' },
  { id: 'davivienda', name: 'Davivienda', kind: 'bank', group: 'Bancos' },
  { id: 'cuscatlan', name: 'Banco Cuscatlán', kind: 'bank', group: 'Bancos' },
  { id: 'promerica', name: 'Promerica', kind: 'bank', group: 'Bancos' },
  { id: 'hipotecario', name: 'Banco Hipotecario', kind: 'bank', group: 'Bancos' },
  { id: 'n1co', name: 'n1co', kind: 'wallet', group: 'Billeteras' },
  { id: 'cash', name: 'Efectivo', kind: 'cash', group: 'Tus cuentas' },
];

export const moreAccounts: AccountChoice[] = [
  { id: 'atlantida', name: 'Banco Atlántida', kind: 'bank', group: 'Bancos' },
  { id: 'azul', name: 'Banco Azul', kind: 'bank', group: 'Bancos' },
  { id: 'industrial', name: 'Banco Industrial', kind: 'bank', group: 'Bancos' },
  { id: 'abank', name: 'Abank', kind: 'bank', group: 'Bancos' },
  { id: 'bfa', name: 'Banco de Fomento Agropecuario', kind: 'bank', group: 'Bancos' },
  { id: 'tigo', name: 'Tigo Money', kind: 'wallet', group: 'Billeteras' },
  { id: 'chivo', name: 'Chivo Wallet', kind: 'wallet', group: 'Billeteras' },
  { id: 'multimoney', name: 'Multimoney', kind: 'wallet', group: 'Billeteras' },
  { id: 'fedecredito', name: 'Fedecrédito', kind: 'bank', group: 'Cooperativas y financieras' },
  { id: 'mibanco', name: 'Multi Inversiones Mi Banco', kind: 'bank', group: 'Cooperativas y financieras' },
  { id: 'credicomer', name: 'Credicomer', kind: 'bank', group: 'Cooperativas y financieras' },
];

/** An account typed in the search because it was not on the list. */
export const customAccount = (name: string): AccountChoice => {
  const clean = name.trim().replace(/\s+/g, ' ');
  const label = clean.charAt(0).toUpperCase() + clean.slice(1);
  return { id: `custom:${label.toLowerCase()}`, name: label, kind: 'bank', group: 'Tus cuentas' };
};

export function toNewAccount(choice: AccountChoice, balance: string): NewAccount {
  return { nombre: choice.name, tipo: choice.kind, saldo: parseAmount(balance) };
}

export type PayPlan = 'quincenal' | 'fin' | 'otro';

export const payPlans: { value: PayPlan; label: string }[] = [
  { value: 'quincenal', label: '15 y 30' },
  { value: 'fin', label: 'Fin de mes' },
  { value: 'otro', label: 'Otras fechas' },
];

/** With an amount it is a fixed salary; without one, only the pay days, so the quincena still lines up. */
export function toNewIncome(plan: PayPlan, amount: string): NewIncome | null {
  if (plan === 'otro') return null;
  const value = parseAmount(amount);
  const schedule = plan === 'quincenal' ? { frecuencia: 'quincenal' as const, dias: [15, 31] } : { frecuencia: 'mensual' as const, dias: [31] };
  return value ? { nombre: 'Salario', tipo: 'fijo', monto: value, ...schedule } : { nombre: 'Salario', tipo: 'variable', ...schedule };
}

const weekdays = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

/** «Tu próxima quincena es el lunes 15: faltan 10 días.» */
export function nextPayLine(plan: PayPlan, today = new Date()) {
  if (plan === 'otro') return 'Las eliges después en Perfil, sin apuro.';
  const y = today.getFullYear();
  const m = today.getMonth();
  const day = today.getDate();
  const endOfMonth = new Date(y, m + 1, 0);
  const next = plan === 'quincenal' && day <= 15 ? new Date(y, m, 15) : endOfMonth;
  const left = next.getDate() - day;
  const when = `el ${weekdays[next.getDay()]} ${next.getDate()}`;
  const lead = plan === 'quincenal' ? `Tu próxima quincena es ${when}` : `Tu próximo pago es ${when}`;
  if (left === 0) return `${lead}: es hoy.`;
  return `${lead}: ${left === 1 ? 'falta 1 día' : `faltan ${left} días`}.`;
}
