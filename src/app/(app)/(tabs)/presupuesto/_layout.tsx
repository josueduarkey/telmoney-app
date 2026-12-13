import { Stack } from 'expo-router';

import { tabStackOptions } from '@/core/navigation/options';

export default function PresupuestoStack() {
  return (
    <Stack screenOptions={tabStackOptions}>
      <Stack.Screen name="index" options={{ title: 'Presupuesto' }} />
      <Stack.Screen name="metas" options={{ title: 'Metas' }} />
      <Stack.Screen name="deudas" options={{ title: 'Deudas' }} />
      <Stack.Screen name="limites" options={{ title: 'Límites' }} />
    </Stack>
  );
}
