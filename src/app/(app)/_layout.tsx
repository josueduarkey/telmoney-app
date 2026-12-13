import { useAuth } from '@clerk/expo';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { isUnauthorized } from '@/core/api/errors';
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
        <Stack.Screen
          name="registro"
          options={{
            presentation: 'formSheet',
            sheetAllowedDetents: [0.94],
            sheetGrabberVisible: true,
            sheetCornerRadius: 24,
          }}
        />
      </Stack.Protected>
      <Stack.Protected guard={!linked}>
        <Stack.Screen name="conectar" />
      </Stack.Protected>
    </Stack>
  );
}
