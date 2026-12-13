import { Stack } from 'expo-router';

import { tabStackOptions } from '@/core/navigation/options';

export default function MovimientosStack() {
  return (
    <Stack screenOptions={tabStackOptions}>
      <Stack.Screen name="index" options={{ title: 'Movimientos' }} />
    </Stack>
  );
}
