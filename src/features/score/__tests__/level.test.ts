import { missingScoreMessage, scoreLevel } from '../level';

describe('scoreLevel', () => {
  it('uses the same cut-offs as the bot', () => {
    expect(scoreLevel(80)).toBe('good');
    expect(scoreLevel(79)).toBe('fair');
    expect(scoreLevel(60)).toBe('fair');
    expect(scoreLevel(59)).toBe('low');
  });
});

describe('missingScoreMessage', () => {
  it('tells apart a day without movements from too few days', () => {
    expect(missingScoreMessage('sin_hoy')).toContain('Hoy');
    expect(missingScoreMessage('pocos')).toContain('más días');
  });
});
