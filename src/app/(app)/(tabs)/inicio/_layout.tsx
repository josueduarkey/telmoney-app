import { Stack } from 'expo-router';

import { tabStackOptions } from '@/core/navigation/options';

export default function InicioStack() {
  return (
    <Stack screenOptions={tabStackOptions}>
      <Stack.Screen name="index" options={{ title: 'Inicio' }} />
      <Stack.Screen name="reporte" options={{ title: 'Tu semana' }} />
      <Stack.Screen name="analisis" options={{ title: 'En qué gastaste' }} />
    </Stack>
  );
}
