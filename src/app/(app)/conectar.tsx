import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { Button, Card, colors, Feedback, spacing, Text, WhatsAppTile } from '@/design';
import { useConnectLater, useLinkWhatsApp, useMe, useRefetchMeOnFocus } from '@/features/session';

const steps = [
  'Toca «Abrir WhatsApp». Se abre el chat con Telmoney y el mensaje ya escrito.',
  'Envíalo tal cual. El bot te pregunta si conecta tu cuenta.',
  'Responde «Sí, conectar» y vuelve aquí.',
];

export default function ConnectWhatsAppScreen() {
  const link = useLinkWhatsApp();
  const me = useMe();
  const connect = useConnectLater();
  useRefetchMeOnFocus(link.isSuccess);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.body}>
        <WhatsAppTile size={64} />
        <View style={{ gap: spacing.sm }}>
          <Text variant="title" accessibilityRole="header">
            Conecta tu WhatsApp
          </Text>
          <Text variant="callout" color={colors.muted}>
            Telmoney vive en WhatsApp: la app muestra lo mismo que registras con el bot. Si ahora no puedes, hazlo después desde Perfil.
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
        {link.error ? <Feedback message={errorMessage(link.error)} /> : null}
      </View>

      <View style={styles.actions}>
        <Button label="Abrir WhatsApp" loading={link.isPending} onPress={() => link.mutate()} />
        {link.isSuccess ? (
          <Button label="Ya lo conecté" variant="secondary" loading={me.isFetching} onPress={() => me.refetch()} />
        ) : null}
        <Button label="Más tarde" variant="ghost" onPress={connect.postpone} />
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
