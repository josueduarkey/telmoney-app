import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { useEffect, useState } from 'react';

import { isApiError } from '@/core/api/errors';

import { isNotAvailableYet, understandAudio, type HeardAudio } from './api';

/** Long enough for «gasté 1.20 en el bus, con la tarjeta»; past this it is a speech, not an entry. */
export const MAX_SECONDS = 30;

export type VoicePhase =
  | { name: 'starting' }
  | { name: 'denied' }
  | { name: 'recording' }
  | { name: 'thinking' }
  | { name: 'heard'; result: HeardAudio }
  | { name: 'missed'; message: string }
  | { name: 'unavailable' };

const recording = { ...RecordingPresets.HIGH_QUALITY, isMeteringEnabled: true };

export function useVoiceEntry() {
  const recorder = useAudioRecorder(recording);
  const state = useAudioRecorderState(recorder, 100);
  const [phase, setPhase] = useState<VoicePhase>({ name: 'starting' });
  const failed = () => setPhase({ name: 'missed', message: 'No pudimos usar el micrófono. Intenta de nuevo.' });

  const begin = async () => {
    const permission = await requestRecordingPermissionsAsync();
    if (!permission.granted) {
      setPhase({ name: 'denied' });
      return;
    }
    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
    await recorder.prepareToRecordAsync();
    recorder.record();
    setPhase({ name: 'recording' });
  };

  const start = () => {
    setPhase({ name: 'starting' });
    begin().catch(failed);
  };

  const stop = async () => {
    if (phase.name !== 'recording') return;
    setPhase({ name: 'thinking' });
    await recorder.stop();
    await setAudioModeAsync({ allowsRecording: false });
    const uri = recorder.uri;
    if (!uri) {
      setPhase({ name: 'missed', message: 'No se grabó nada. Intenta de nuevo.' });
      return;
    }
    try {
      setPhase({ name: 'heard', result: await understandAudio(uri) });
    } catch (error) {
      if (isNotAvailableYet(error)) setPhase({ name: 'unavailable' });
      else if (isApiError(error) && error.status === 422) setPhase({ name: 'missed', message: 'Prueba más cerca del teléfono o escríbelo a mano.' });
      else setPhase({ name: 'missed', message: isApiError(error) ? error.message : 'No pudimos enviar el audio. Revisa tu conexión.' });
    }
  };

  useEffect(() => {
    // Starts once the screen is up, so the first words are not lost to the opening animation.
    const timer = setTimeout(() => begin().catch(failed), 250);
    return () => clearTimeout(timer);
    // Only on open; «Grabar de nuevo» calls start.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase.name !== 'recording') return;
    const timer = setTimeout(stop, MAX_SECONDS * 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase.name]);

  // Leaving mid-recording gives the audio session back to music and calls.
  useEffect(() => () => void setAudioModeAsync({ allowsRecording: false }).catch(() => undefined), []);

  const seconds = Math.floor(state.durationMillis / 1000);

  // Metering comes in decibels, about -60 when quiet and 0 when loud.
  const level = Math.min(1, Math.max(0, ((state.metering ?? -60) + 60) / 60));

  return { phase, seconds, level, start, stop };
}
