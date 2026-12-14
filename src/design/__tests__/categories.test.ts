import { categoryLabel, categoryStyle, tones } from '../categories';

describe('categoryStyle', () => {
  it('matches names without accents or case', () => {
    expect(categoryStyle('SÚPER').solid).toBe(tones.cyan.solid);
    expect(categoryStyle('Comida fuera').symbol).toBe('fork.knife');
  });

  it('falls back to gray', () => {
    expect(categoryStyle('Varios')).toMatchObject(tones.gray);
    expect(categoryStyle(null)).toMatchObject(tones.gray);
  });
});

describe('categoryLabel', () => {
  it('capitalizes the first letter only', () => {
    expect(categoryLabel('comida fuera')).toBe('Comida fuera');
    expect(categoryLabel('ñoños')).toBe('Ñoños');
    expect(categoryLabel(null)).toBe('');
  });
});
