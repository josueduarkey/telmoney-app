const weekdays = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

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
