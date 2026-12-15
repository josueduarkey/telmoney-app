import { addDays, dayLabel, greeting, longDate, parseISODate, periodRange, quincena, shortDayLabel, timeOf, toISODate, untilLabel } from '../dates';

describe('dates', () => {
  const today = new Date(2026, 11, 12);

  it('round-trips ISO dates in local time', () => {
    expect(toISODate(parseISODate('2026-12-03T10:00:00'))).toBe('2026-12-03');
  });

  it('adds days across months', () => {
    expect(toISODate(addDays(new Date(2026, 11, 31), 1))).toBe('2027-01-01');
  });

  it('says until when the money has to last', () => {
    expect(untilLabel('2026-12-24')).toBe('hasta el 24 dic');
    expect(untilLabel(null)).toBe('hasta fin de mes');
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

describe('longDate', () => {
  it('writes the weekday, day and month', () => {
    expect(longDate(new Date(2025, 11, 5))).toBe('Viernes 5 de diciembre');
  });
});

describe('greeting', () => {
  it('follows the time of day', () => {
    expect(greeting(new Date(2025, 11, 5, 7))).toBe('Buenos días');
    expect(greeting(new Date(2025, 11, 5, 15))).toBe('Buenas tardes');
    expect(greeting(new Date(2025, 11, 5, 21))).toBe('Buenas noches');
    expect(greeting(new Date(2025, 11, 5, 2))).toBe('Buenas noches');
  });
});

describe('periodRange', () => {
  const today = new Date(2025, 11, 20, 10);
  it('covers today, the quincena or the month up to today', () => {
    expect(periodRange('day', today)).toEqual({ from: '2025-12-20', to: '2025-12-20' });
    expect(periodRange('quincena', today)).toEqual({ from: '2025-12-16', to: '2025-12-20' });
    expect(periodRange('month', today)).toEqual({ from: '2025-12-01', to: '2025-12-20' });
  });
});

describe('shortDayLabel', () => {
  const today = new Date(2025, 11, 5, 18);
  it('names today and yesterday', () => {
    expect(shortDayLabel('2025-12-05', today)).toBe('Hoy, 5 dic');
    expect(shortDayLabel('2025-12-04T09:30:00', today)).toBe('Ayer, 4 dic');
  });
  it('uses the weekday for older days and the year when it changes', () => {
    expect(shortDayLabel('2025-12-03', today)).toBe('Mié, 3 dic');
    expect(shortDayLabel('2024-12-30', today)).toBe('Lun, 30 dic 2024');
  });
});

describe('timeOf', () => {
  it('reads the hour from a timestamp', () => {
    expect(timeOf('2025-12-05T12:11:00')).toBe('12:11');
    expect(timeOf('2025-12-05')).toBe('');
  });
});
