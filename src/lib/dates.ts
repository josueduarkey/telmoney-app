const weekdays = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

export const monthName = (month: number) => months[month];

export function parseISODate(value: string) {
  const [y, m, d] = value.slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function toISODate(date: Date) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export function dayLabel(value: string, today = new Date()) {
  const date = parseISODate(value);
  const diff = Math.round((startOfDay(today).getTime() - date.getTime()) / 86_400_000);
  const base = `${weekdays[date.getDay()]} ${date.getDate()}`;
  if (diff === 0) return `Hoy · ${base}`;
  if (diff === 1) return `Ayer · ${base}`;
  const label = base.charAt(0).toUpperCase() + base.slice(1);
  return date.getMonth() === today.getMonth() ? label : `${label} de ${months[date.getMonth()].slice(0, 3)}`;
}

export function quincena(today = new Date()) {
  const y = today.getFullYear();
  const m = today.getMonth();
  const first = today.getDate() <= 15;
  const start = new Date(y, m, first ? 1 : 16);
  const end = first ? new Date(y, m, 15) : new Date(y, m + 1, 0);
  const daysLeft = Math.round((end.getTime() - startOfDay(today).getTime()) / 86_400_000);
  return { start, end, daysLeft, label: `${start.getDate()} al ${end.getDate()} de ${months[m].slice(0, 3)}` };
}

export function longDate(date = new Date()) {
  const weekday = weekdays[date.getDay()];
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)} ${date.getDate()} de ${months[date.getMonth()]}`;
}

export function greeting(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return 'Buenos días';
  if (hour >= 12 && hour < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

export type SpendingPeriod = 'day' | 'quincena' | 'month';

export function periodRange(period: SpendingPeriod, today = new Date()) {
  const start =
    period === 'day'
      ? startOfDay(today)
      : period === 'quincena'
        ? quincena(today).start
        : new Date(today.getFullYear(), today.getMonth(), 1);
  return { from: toISODate(start), to: toISODate(today) };
}

const shortWeekdays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

export function shortDayLabel(value: string, today = new Date()) {
  const date = parseISODate(value);
  const diff = Math.round((startOfDay(today).getTime() - date.getTime()) / 86_400_000);
  const day = `${date.getDate()} ${months[date.getMonth()].slice(0, 3)}`;
  if (diff === 0) return `Hoy, ${day}`;
  if (diff === 1) return `Ayer, ${day}`;
  const year = date.getFullYear() === today.getFullYear() ? '' : ` ${date.getFullYear()}`;
  return `${shortWeekdays[date.getDay()]}, ${day}${year}`;
}

/** «del 3 dic al 15 dic», for a range someone picked. */
export function rangeLabel(from: string, to: string) {
  const day = (value: string) => {
    const date = parseISODate(value);
    return `${date.getDate()} ${months[date.getMonth()].slice(0, 3)}`;
  };
  return from === to ? `el ${day(from)}` : `del ${day(from)} al ${day(to)}`;
}

/** «hasta el 24 dic», the way a sentence about the next income ends. */
export function untilLabel(value: string | null | undefined) {
  if (!value) return 'hasta fin de mes';
  const date = parseISODate(value);
  return `hasta el ${date.getDate()} ${months[date.getMonth()].slice(0, 3)}`;
}

export function timeOf(value: string) {
  return value.length > 10 ? value.slice(11, 16) : '';
}
