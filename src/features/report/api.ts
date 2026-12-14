import { request } from '@/core/api/client';

import type { Summary } from './types';

export const fetchSummary = (days: number) => request<Summary>(`/me/resumen?dias=${days}`);

/** Sends the last weekly report by WhatsApp right now, up to three times a day. */
export const sendTestReport = (key: string) =>
  request<{ enviado: boolean }>('/me/reporte_semanal/prueba', { method: 'POST', headers: { 'Idempotency-Key': key } });
