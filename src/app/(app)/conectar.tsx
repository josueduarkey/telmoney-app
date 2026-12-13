import { useAuth } from '@clerk/expo';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { Button, Card, colors, Icon, icons, spacing, Text } from '@/design';
import { Feedback } from '@/features/auth';
import { useLinkWhatsApp, useMe, useRefetchMeOnFocus } from '@/features/session';

const steps = [
  'Toca «Abrir WhatsApp». Se abre el chat con Telmoney y el mensaje ya escrito.',
  'Envíalo tal cual. El bot te pregunta si conecta tu cuenta.',
  'Responde «Sí, conectar» y vuelve aquí.',
];

export default function ConnectWhatsAppScreen() {
  const link = useLinkWhatsApp();
  const me = useMe();
  const { signOut } = useAuth();
  useRefetchMeOnFocus(link.isSuccess);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.body}>
        <View style={styles.badge}>
          <Icon name={icons.chat} size={28} color={colors.brandDark} />
        </View>
        <View style={{ gap: spacing.sm }}>
          <Text variant="title" accessibilityRole="header">
            Conecta tu WhatsApp
          </Text>
          <Text variant="callout" color={colors.muted}>
            Telmoney vive en WhatsApp. La app muestra lo mismo que registras con el bot.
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
        <Button label="Abrir WhatsApp" icon={icons.chat} loading={link.isPending} onPress={() => link.mutate()} />
        {link.isSuccess ? (
          <Button label="Ya lo conecté" variant="secondary" loading={me.isFetching} onPress={() => me.refetch()} />
        ) : null}
        <Button label="Cerrar sesión" variant="ghost" onPress={() => signOut()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  body: { flex: 1, padding: spacing.xxl, gap: spacing.xxl, justifyContent: 'center' },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.brandTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  step: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  number: { width: 20 },
  actions: { paddingHorizontal: spacing.xxl, paddingBottom: spacing.lg, gap: spacing.sm },
});
