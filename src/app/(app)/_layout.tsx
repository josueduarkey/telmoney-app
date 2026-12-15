import { useAuth } from '@clerk/expo';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { errorMessage, isUnauthorized } from '@/core/api/errors';
import { fittedSheetOptions as fitted, sheetOptions as sheet } from '@/core/navigation/options';
import { Button, colors, ErrorState, Screen, spacing } from '@/design';
import { HomeSkeleton } from '@/features/home';
import { useConnectLater, useMe } from '@/features/session';

export default function AppLayout() {
  const me = useMe();
  const connect = useConnectLater();
  const { signOut } = useAuth();

  useEffect(() => {
    if (me.error) console.warn('GET /me', me.error);
  }, [me.error]);

  if (!me.data || connect.isPending) {
    if (!me.error) {
      // Most people land on Inicio, so the wait already looks like it.
      return (
        <Screen headerless scrollEnabled={false} contentContainerStyle={{ gap: spacing.xxxl }}>
          <HomeSkeleton />
        </Screen>
      );
    }
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: spacing.xl, backgroundColor: colors.surface }}>
        <ErrorState
          message={isUnauthorized(me.error) ? `El servidor no aceptó tu sesión: ${errorMessage(me.error)}` : errorMessage(me.error)}
          onRetry={me.refetch}
        />
        <Button label="Cerrar sesión" variant="ghost" onPress={() => signOut()} />
      </View>
    );
  }

  const linked = me.data.vinculado;
  const askToConnect = !linked && !connect.later;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.surface } }}>
      {/* The router opens the first route by file order, not by this order, so each side names the other. */}
      <Stack.Protected guard={askToConnect} redirectTo="(tabs)">
        <Stack.Screen name="conectar" />
      </Stack.Protected>
      <Stack.Protected guard={!askToConnect} redirectTo="conectar">
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Screen name="borrar-cuenta" options={sheet} />
      <Stack.Protected guard={linked}>
        <Stack.Screen name="registro" options={sheet} />
        <Stack.Screen name="movimiento/[id]/index" options={fitted} />
        <Stack.Screen name="movimiento/[id]/editar" options={sheet} />
        <Stack.Screen name="abono" options={sheet} />
        <Stack.Screen name="nueva-meta" options={sheet} />
        <Stack.Screen name="meta/[id]/index" options={fitted} />
        <Stack.Screen name="meta/[id]/editar" options={sheet} />
        <Stack.Screen name="nueva-cuenta" options={sheet} />
        <Stack.Screen name="cuenta/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="editar-saldo" options={sheet} />
        <Stack.Screen name="reporte-semanal" options={sheet} />
        <Stack.Screen name="filtros" options={sheet} />
        <Stack.Screen name="nueva-deuda" options={sheet} />
        <Stack.Screen name="deuda/[id]/index" options={fitted} />
        <Stack.Screen name="deuda/[id]/editar" options={sheet} />
        <Stack.Screen name="editar-perfil" options={fitted} />
        <Stack.Screen name="avisos-cobros" options={fitted} />
        <Stack.Screen name="planes" options={sheet} />
        <Stack.Screen name="nueva-categoria" options={fitted} />
        <Stack.Screen name="categoria/[id]" options={fitted} />
        <Stack.Screen name="noche-financiera" options={sheet} />
        <Stack.Screen name="simulador" options={sheet} />
        <Stack.Screen name="nuevo-limite" options={sheet} />
        <Stack.Screen name="nueva-suscripcion" options={sheet} />
        <Stack.Screen name="nuevo-gasto-fijo" options={sheet} />
        <Stack.Screen name="suscripcion/[id]/index" options={fitted} />
        <Stack.Screen name="suscripcion/[id]/editar" options={sheet} />
        <Stack.Screen name="bienvenida" options={{ presentation: 'fullScreenModal' }} />
      </Stack.Protected>
    </Stack>
  );
}
