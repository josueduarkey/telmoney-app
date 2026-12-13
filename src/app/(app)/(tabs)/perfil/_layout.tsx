import { Stack } from 'expo-router';

import { tabStackOptions } from '@/core/navigation/options';

export default function PerfilStack() {
  return (
    <Stack screenOptions={tabStackOptions}>
      <Stack.Screen name="index" options={{ title: 'Perfil' }} />
    </Stack>
  );
}
