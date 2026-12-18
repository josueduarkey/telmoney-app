import type { Today } from '@/core/api/types';

export type PlanStatus = {
  estado: string;
  nivel: 'gratis' | 'starter' | 'pro' | null;
  plan: string | null;
  prueba_hasta: string | null;
  pagado_hasta: string | null;
};

export type PlanPrice = { plan: string; nombre: string; monto: number; periodo: 'mes' | 'año' };

export type PlanUsage = Record<'recordatorios' | 'metas' | 'cuentas' | 'deudas', { usados: number; tope: number | null }>;

export type LinkedProfile = {
  vinculado: true;
  usuario: { nombre: string | null; whatsapp: string | null; zona: string | null; desde: string | null };
  plan: PlanStatus;
  hoy: Today | null;
  precios?: PlanPrice[];
  uso?: PlanUsage;
};

export type Me = { vinculado: false } | LinkedProfile;

export type PaymentAlerts = { activo: boolean; dias: number[] };

/** The day and the hour come from the plan; only `whatsapp` can be changed. */
export type WeeklyReportSettings = { whatsapp: boolean; dia: 'lunes' | 'domingo'; hora: string };

/** `reporte_semanal` is missing while the server does not deliver the report yet. */
export type ProfileSettings = { nombre: string | null; avisos_pagos: PaymentAlerts; reporte_semanal?: WeeklyReportSettings };

export type ProfileChanges = { nombre?: string; avisos_pagos?: Partial<PaymentAlerts>; reporte_semanal?: { whatsapp: boolean } };

export type LinkCode = { codigo: string; mensaje: string; expira: string };

/** What the server takes to start a profile without WhatsApp. Both can be changed later in the profile. */
export type StartProfile = { nombre?: string; zona?: string };
