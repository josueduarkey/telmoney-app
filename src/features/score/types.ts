export type ScoreComponent = { clave: string; nombre: string; puntos: number; peso: number; detalle: string };

export type Score = {
  puntaje: number | null;
  dia: string;
  componentes: ScoreComponent[];
  motivo_sin_datos: 'sin_hoy' | 'pocos' | null;
};
