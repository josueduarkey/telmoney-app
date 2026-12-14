import { Stack } from 'expo-router';

import { tabStackOptions } from '@/core/navigation/options';

export default function PerfilStack() {
  return (
    <Stack screenOptions={tabStackOptions}>
      <Stack.Screen name="index" options={{ title: 'Tu perfil' }} />
      <Stack.Screen name="categorias" options={{ title: 'Categorías' }} />
      <Stack.Screen name="cuentas" options={{ title: 'Cuentas y bancos' }} />
    </Stack>
  );
}
