import type { MovementType } from '@/core/api/types';

export const saveLabels: Record<MovementType, string> = {
  expense: 'Guardar gasto',
  income: 'Guardar ingreso',
  transfer: 'Guardar transferencia',
};
