import { Stack } from 'expo-router';

import { tabStackOptions } from '@/core/navigation/options';

export default function InicioStack() {
  return (
    <Stack screenOptions={tabStackOptions}>
      <Stack.Screen name="index" options={{ title: 'Inicio' }} />
    </Stack>
  );
}
