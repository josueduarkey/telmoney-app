export type Summary = {
  gastado: number;
  ingresos: number;
  por_dia: { dia: string; total: number }[];
  por_categoria: { nombre: string; emoji: string | null; total: number; n: number }[];
};
