import { useAuth } from '@clerk/expo';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { errorMessage, isUnauthorized } from '@/core/api/errors';
import { sheetOptions as sheet } from '@/core/navigation/options';
import { Button, colors, ErrorState, LoadingState, spacing } from '@/design';
import { useMe } from '@/features/session';

export default function AppLayout() {
  const me = useMe();
  const { signOut } = useAuth();

  useEffect(() => {
    if (me.error) console.warn('GET /me', me.error);
  }, [me.error]);

  if (me.isPending || me.error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: spacing.xl, backgroundColor: colors.surface }}>
        {me.error ? (
          <>
            <ErrorState
              message={isUnauthorized(me.error) ? `El servidor no aceptó tu sesión: ${errorMessage(me.error)}` : errorMessage(me.error)}
              onRetry={me.refetch}
            />
            <Button label="Cerrar sesión" variant="ghost" onPress={() => signOut()} />
          </>
        ) : (
          <LoadingState />
        )}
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
