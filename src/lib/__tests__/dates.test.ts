import { dayLabel, parseISODate, quincena, toISODate } from '../dates';

describe('dates', () => {
  const today = new Date(2026, 11, 12);

  it('round-trips ISO dates in local time', () => {
    expect(toISODate(parseISODate('2026-12-03T10:00:00'))).toBe('2026-12-03');
  });

  it('labels today, yesterday and older days', () => {
    expect(dayLabel('2026-12-12', today)).toBe('Hoy · sábado 12');
    expect(dayLabel('2026-12-11', today)).toBe('Ayer · viernes 11');
    expect(dayLabel('2026-12-08', today)).toBe('Martes 8');
    expect(dayLabel('2026-11-30', today)).toBe('Lunes 30 de nov');
  });

  it('finds the current quincena', () => {
    const first = quincena(today);
    expect(first.start.getDate()).toBe(1);
    expect(first.end.getDate()).toBe(15);
    expect(first.daysLeft).toBe(3);
    const second = quincena(new Date(2026, 1, 20));
    expect(second.start.getDate()).toBe(16);
    expect(second.end.getDate()).toBe(28);
  });
});
