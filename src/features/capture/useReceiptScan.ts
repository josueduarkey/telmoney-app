import type { CameraView } from 'expo-camera';
import { useState, type RefObject } from 'react';

import { isApiError } from '@/core/api/errors';

import { isNotAvailableYet, understandReceipt, type ReadReceipt } from './api';

export type ScanPhase =
  | { name: 'aiming' }
  | { name: 'reading'; photo: string }
  | { name: 'read'; photo: string; result: ReadReceipt }
  | { name: 'missed'; message: string }
  | { name: 'unavailable' };

export function useReceiptScan(camera: RefObject<CameraView | null>) {
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<ScanPhase>({ name: 'aiming' });

  const shoot = async () => {
    if (!ready || phase.name !== 'aiming') return;
    const picture = await camera.current?.takePictureAsync({ quality: 0.6, shutterSound: false });
    if (!picture) return;
    setPhase({ name: 'reading', photo: picture.uri });
    try {
      setPhase({ name: 'read', photo: picture.uri, result: await understandReceipt(picture.uri) });
    } catch (error) {
      if (isNotAvailableYet(error)) setPhase({ name: 'unavailable' });
      else if (isApiError(error) && error.status === 422) setPhase({ name: 'missed', message: 'No encontramos el total. Acerca el recibo, con buena luz, o escríbelo a mano.' });
      else setPhase({ name: 'missed', message: isApiError(error) ? error.message : 'No pudimos enviar la foto. Revisa tu conexión.' });
    }
  };

  const retake = () => {
    setReady(false);
    setPhase({ name: 'aiming' });
  };

  return { ready, onReady: () => setReady(true), phase, shoot, retake };
}
