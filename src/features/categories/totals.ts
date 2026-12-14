type Counted = { tipo: string; id_categoria: number | null; monto: number | null };

export type CategoryTotal = { amount: number; count: number };

export function totalsByCategory(movements: Counted[], type: 'expense' | 'income') {
  const totals = new Map<number, CategoryTotal>();
  for (const movement of movements) {
    if (movement.tipo !== type || movement.id_categoria == null) continue;
    const current = totals.get(movement.id_categoria) ?? { amount: 0, count: 0 };
    current.amount += movement.monto ?? 0;
    current.count += 1;
    totals.set(movement.id_categoria, current);
  }
  return totals;
}

export function movementCountLabel(count: number) {
  if (count === 1) return '1 movimiento';
  return `${count} movimientos`;
}
