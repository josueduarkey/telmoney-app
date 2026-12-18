import { formatMoney, parseAmount } from '@/lib/money';

import { goals, nextPayLine, payPlans } from './drafts';
import type { Onboarding } from './hooks';

type Note = { text: string; tone: 'good' | 'hint' } | null;

const plural = (count: number, one: string, many: string) => (count === 1 ? `1 ${one}` : `${count} ${many}`);

const balanceTotal = (flow: Onboarding) => flow.picked.reduce((sum, choice) => sum + (parseAmount(flow.balances[choice.id] ?? '') ?? 0), 0);

export const firstName = (name: string) => {
  const word = name.trim().split(/\s+/)[0] ?? '';
  return word ? word.charAt(0).toUpperCase() + word.slice(1) : '';
};

/** The line above the button, answering what the person just did. */
export function stepNote(step: number, flow: Onboarding, lastGoal: string | null): Note {
  const count = flow.picked.length;
  switch (step) {
    case 1:
      return firstName(flow.name) ? { text: `Mucho gusto, ${firstName(flow.name)}. Empecemos.`, tone: 'good' } : null;
    case 2: {
      const hint = goals.find((goal) => goal.id === lastGoal)?.hint;
      if (hint) return { text: hint, tone: 'good' };
      if (flow.goals.length) return { text: `${plural(flow.goals.length, 'objetivo elegido', 'objetivos elegidos')}. Los cambias después.`, tone: 'good' };
      return { text: 'Si no estás seguro, toca Saltar. No pasa nada.', tone: 'hint' };
    }
    case 3: {
      if (!count) return { text: 'Elige al menos una para ver tu saldo en Inicio.', tone: 'hint' };
      const total = balanceTotal(flow);
      if (total > 0) return { text: `Total en tus cuentas: ${formatMoney(total)}.`, tone: 'good' };
      return { text: `${plural(count, 'cuenta lista', 'cuentas listas')}. Las verás juntas en Inicio.`, tone: 'good' };
    }
    case 4:
      return { text: flow.mode === 'whatsapp' ? 'Perfecto: anota donde te quede más cerca.' : 'Listo: todo se anota aquí, en la app.', tone: 'good' };
    case 5:
      return { text: `${nextPayLine(flow.pay)}${flow.dailyNumber ? ' Número del día encendido.' : ''}`, tone: 'good' };
    default:
      return null;
  }
}

export function ctaLabel(step: number, flow: Onboarding) {
  const count = flow.picked.length;
  if (step === 1) return 'Empezar';
  if (step === 3) return count ? `Continuar con ${plural(count, 'cuenta', 'cuentas')}` : 'Continuar sin cuentas';
  if (step === 5) return 'Terminar';
  return 'Continuar';
}

/** What the «¡Listo!» screen says was set up. Only what was really saved. */
export function summaryRows(flow: Onboarding, payWasSkipped: boolean) {
  const count = flow.picked.length;
  const total = balanceTotal(flow);
  const chosen = goals.filter((goal) => flow.goals.includes(goal.id)).map((goal) => goal.label);
  const income = parseAmount(flow.income);
  const plan = payPlans.find((item) => item.value === flow.pay)?.label ?? '';
  return [
    chosen.length ? { title: 'Tus objetivos', text: chosen.join(' · ') } : { title: 'Lo esencial', text: 'Lo ajustas cuando quieras' },
    count
      ? { title: `${plural(count, 'cuenta', 'cuentas')} en Inicio`, text: total > 0 ? `Total: ${formatMoney(total)}` : 'Los saldos los pones desde Inicio' }
      : { title: 'Sin cuentas todavía', text: 'Las agregas desde Perfil' },
    flow.mode === 'whatsapp'
      ? { title: 'Anotas en la app y WhatsApp', text: 'Conecta tu número con el botón de abajo' }
      : { title: 'Anotas en la app', text: 'Con el +, tu voz o una foto' },
    payWasSkipped || flow.pay === 'otro'
      ? { title: 'Tus fechas de pago', text: 'Las eliges después en Perfil' }
      : { title: `Quincena: ${plan}`, text: `${income ? `Ingreso: ${formatMoney(income)} · ` : ''}Número del día ${flow.dailyNumber ? 'encendido' : 'apagado'}` },
  ];
}
