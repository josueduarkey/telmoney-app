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

export type ProfileSettings = { nombre: string | null; avisos_pagos: PaymentAlerts };

export type ProfileChanges = { nombre?: string; avisos_pagos?: Partial<PaymentAlerts> };

export type LinkCode = { codigo: string; mensaje: string; expira: string };
