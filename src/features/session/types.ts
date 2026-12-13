import type { Today } from '@/core/api/types';

export type PlanStatus = {
  estado: string;
  nivel: 'gratis' | 'starter' | 'pro' | null;
  plan: string | null;
  prueba_hasta: string | null;
  pagado_hasta: string | null;
};

export type LinkedProfile = {
  vinculado: true;
  usuario: { nombre: string | null; whatsapp: string | null; zona: string | null; desde: string | null };
  plan: PlanStatus;
  hoy: Today | null;
};

export type Me = { vinculado: false } | LinkedProfile;

export type LinkCode = { codigo: string; mensaje: string; expira: string };
