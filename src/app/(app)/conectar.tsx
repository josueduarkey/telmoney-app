import { useUser } from '@clerk/expo';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { Button, Card, colors, Feedback, spacing, Text, WhatsAppTile } from '@/design';
import { useMarkWelcomePending } from '@/features/onboarding';
import { startProfileBody, useLinkWhatsApp, useMe, useRefetchMeOnFocus, useStartWithoutWhatsApp } from '@/features/session';

const steps = [
  'Toca «Abrir WhatsApp». Se abre el chat con Telmoney y el mensaje ya escrito.',
  'Envíalo tal cual. El bot te pregunta si conecta tu cuenta.',
  'Responde «Sí, conectar» y vuelve aquí.',
];

/** The phone's IANA time zone, or nothing if the runtime cannot tell. The server then uses El Salvador. */
const deviceTimeZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return undefined;
  }
};

export default function ConnectWhatsAppScreen() {
  const link = useLinkWhatsApp();
  const start = useStartWithoutWhatsApp();
  const welcome = useMarkWelcomePending();
  const me = useMe();
  const { user } = useUser();
  const [error, setError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  useRefetchMeOnFocus(link.isSuccess);

  const continueWithoutWhatsApp = async () => {
    setError(null);
    setStarting(true);
    try {
      // Marked first: once the start succeeds the app opens Inicio, which looks for it.
      await welcome.mark();
      await start.run(startProfileBody(user?.fullName ?? user?.firstName, deviceTimeZone()));
    } catch (cause) {
      await welcome.unmark().catch(() => undefined);
      setError(errorMessage(cause));
      setStarting(false);
    }
  };

  const failure = error ?? (link.error ? errorMessage(link.error) : null);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.body}>
        <WhatsAppTile size={64} />
        <View style={{ gap: spacing.sm }}>
          <Text variant="title" accessibilityRole="header">
            Conecta tu WhatsApp
          </Text>
          <Text variant="callout" color={colors.muted}>
            Si ya anotas tus gastos con el bot, conéctalo para verlos aquí. Si no, usa la app sola y conéctalo cuando quieras desde Perfil.
          </Text>
        </View>

        <Card tone="muted">
          {steps.map((step, index) => (
            <View key={step} style={styles.step}>
              <Text variant="bodyStrong" color={colors.brandDark} style={styles.number}>
                {index + 1}
              </Text>
              <Text variant="callout" style={{ flex: 1 }}>
                {step}
              </Text>
            </View>
          ))}
        </Card>

        {link.data ? (
          <Text variant="caption" color={colors.muted} align="center">
            Tu código: {link.data.codigo}. Vence en 10 minutos.
          </Text>
        ) : null}
        {failure ? <Feedback message={failure} /> : null}
      </View>

      <View style={styles.actions}>
        <Button label="Abrir WhatsApp" loading={link.isPending} disabled={starting} onPress={() => link.mutate()} />
        {link.isSuccess ? (
          <Button label="Ya lo conecté" variant="secondary" loading={me.isFetching} onPress={() => me.refetch()} />
        ) : null}
        <Button label="Usar sin WhatsApp" variant="ghost" loading={starting} disabled={link.isPending} onPress={continueWithoutWhatsApp} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  body: { flex: 1, padding: spacing.xxl, gap: spacing.xxl, justifyContent: 'center' },
  step: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  number: { width: 20 },
  actions: { paddingHorizontal: spacing.xxl, paddingBottom: spacing.lg, gap: spacing.sm },
});
