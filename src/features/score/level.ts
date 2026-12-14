import type { Score } from './types';

export type ScoreLevel = 'good' | 'fair' | 'low';

/** Same cut-offs the bot uses for its traffic light. */
export function scoreLevel(value: number, max = 100): ScoreLevel {
  const ratio = max > 0 ? value / max : 0;
  if (ratio >= 0.8) return 'good';
  return ratio >= 0.6 ? 'fair' : 'low';
}

export const levelLabel: Record<ScoreLevel, string> = { good: 'Vas muy bien', fair: 'Vas bien, con algo por mejorar', low: 'Hoy toca ajustar' };

export function missingScoreMessage(reason: Score['motivo_sin_datos']) {
  if (reason === 'sin_hoy') return 'Hoy todavía no anotas nada. Registra un movimiento y vuelve en la noche.';
  return 'Necesitamos más días con movimientos para calcularlo.';
}
