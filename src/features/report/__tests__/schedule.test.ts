import { arrivalLabel } from '../schedule';

describe('arrivalLabel', () => {
  it('says the day and the hour the report arrives', () => {
    expect(arrivalLabel({ dia: 'lunes', hora: '07:00' })).toBe('Te llega los lunes a las 7:00 a. m.');
    expect(arrivalLabel({ dia: 'domingo', hora: '20:40' })).toBe('Te llega los domingos a las 8:40 p. m.');
    expect(arrivalLabel({ dia: 'domingo', hora: '13:05' })).toBe('Te llega los domingos a la 1:05 p. m.');
  });
});
