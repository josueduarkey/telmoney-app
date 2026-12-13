import { useAuth } from '@clerk/expo';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { isUnauthorized } from '@/core/api/errors';
import { sheetOptions as sheet } from '@/core/navigation/options';
import { colors, ErrorState, LoadingState } from '@/design';
import { useMe } from '@/features/session';

export default function AppLayout() {
  const me = useMe();
  const { signOut } = useAuth();

  useEffect(() => {
    if (isUnauthorized(me.error)) signOut();
  }, [me.error, signOut]);

  if (me.isPending || me.error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.surface }}>
        {me.error ? <ErrorState message="No pudimos abrir tu cuenta." onRetry={me.refetch} /> : <LoadingState />}
      </View>
    );
  }

  const linked = me.data.vinculado;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.surface } }}>
      <Stack.Protected guard={linked}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="registro" options={sheet} />
        <Stack.Screen name="movimiento/[id]" options={sheet} />
        <Stack.Screen name="abono" options={sheet} />
        <Stack.Screen name="nueva-meta" options={sheet} />
        <Stack.Screen name="nueva-deuda" options={sheet} />
        <Stack.Screen name="nuevo-limite" options={sheet} />
        <Stack.Screen name="bienvenida" options={{ presentation: 'fullScreenModal' }} />
      </Stack.Protected>
      <Stack.Protected guard={!linked}>
        <Stack.Screen name="conectar" />
      </Stack.Protected>
    </Stack>
  );
}
