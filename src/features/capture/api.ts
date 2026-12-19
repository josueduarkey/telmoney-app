import { upload } from '@/core/api/client';
import { isApiError } from '@/core/api/errors';

import type { Proposal } from './proposal';

export type HeardAudio = { texto: string; propuesta: Proposal };

export type ReadReceipt = { comercio?: string | null; total: number; propuesta: Proposal };

type FilePart = { uri: string; name: string; type: string };

function formWith(field: string, file: FilePart) {
  const form = new FormData();
  // React Native reads the file from its uri; the DOM type does not know this shape.
  form.append(field, file as unknown as Blob);
  return form;
}

export const understandAudio = (uri: string) =>
  upload<HeardAudio>('/v1/me/entender/audio', formWith('audio', { uri, name: 'audio.m4a', type: 'audio/m4a' }));

export const understandReceipt = (uri: string) =>
  upload<ReadReceipt>('/v1/me/entender/recibo', formWith('imagen', { uri, name: 'recibo.jpg', type: 'image/jpeg' }));

/** The bot answers 404 Not Found for a route it does not have yet. */
export const isNotAvailableYet = (error: unknown) => isApiError(error) && error.status === 404 && error.message === 'Not Found';
