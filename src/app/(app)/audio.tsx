import { router } from 'expo-router';
import { ActivityIndicator, Linking, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, colors, fonts, icons, radii, spacing, Text } from '@/design';
import { CaptureHeader, CaptureMessage, MAX_SECONDS, ProposalRows, useProposal, useVoiceEntry, Waves } from '@/features/capture';
import { saveLabels } from '@/features/entry';
import { formatMoney } from '@/lib/money';

const clock = (seconds: number) => `0:${String(seconds).padStart(2, '0')}`;

export default function AudioScreen() {
  const voice = useVoiceEntry();
  const { phase } = voice;
  const heard = phase.name === 'heard' ? phase.result : null;
  const proposal = useProposal(heard?.propuesta ?? null);
  const byHand = () => proposal.fixByHand();

  return (
    <SafeAreaView style={styles.safe}>
      <CaptureHeader title="Audio" />
      <View style={styles.body}>
        {phase.name === 'starting' ? <ActivityIndicator color={colors.ink} style={{ flex: 1 }} /> : null}

        {phase.name === 'recording' ? (
          <View style={styles.center}>
            <Waves level={voice.level} />
            <Text style={styles.clock} accessibilityLabel={`Grabando, ${voice.seconds} segundos de ${MAX_SECONDS}`}>
              {clock(voice.seconds)}
            </Text>
            <Text variant="callout" color={colors.muted} align="center">
              Dilo como se lo dirías a alguien: «gasté 1.20 en el bus».
            </Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Detener" onPress={voice.stop} style={({ pressed }) => [styles.stop, pressed && { opacity: 0.85 }]}>
              <View style={styles.stopSquare} />
            </Pressable>
            <Text variant="footnote" color={colors.muted}>
              Detener
            </Text>
          </View>
        ) : null}

        {phase.name === 'thinking' ? (
          <View style={styles.center} accessibilityLiveRegion="polite">
            <ActivityIndicator color={colors.ink} size="large" />
            <Text variant="callout" color={colors.muted}>
              Entendiendo tu audio…
            </Text>
          </View>
        ) : null}

        {heard ? (
          <View style={{ flex: 1, gap: spacing.xl }}>
            <View style={styles.quote}>
              <Text variant="overline" color={colors.muted}>
                ESCUCHÉ
              </Text>
              <Text variant="heading">«{heard.texto}»</Text>
            </View>
            <ProposalRows
              onEdit={byHand}
              rows={[
                { label: 'Monto', value: heard.propuesta.monto ? formatMoney(heard.propuesta.monto) : null, missing: 'No lo escuché' },
                { label: 'Categoría', value: proposal.categoryName, missing: 'Sin categoría' },
                { label: 'Cuenta', value: proposal.accountName, missing: 'Sin cuenta' },
              ]}
            />
            <View style={styles.actions}>
              {proposal.canSave ? (
                <Button label={saveLabels[heard.propuesta.tipo]} loading={proposal.saving} onPress={proposal.save} />
              ) : (
                <Button label="Escribirlo a mano" onPress={byHand} />
              )}
              <Button label="Grabar de nuevo" variant="ghost" icon={icons.mic} onPress={voice.start} />
            </View>
          </View>
        ) : null}

        {phase.name === 'missed' ? (
          <CaptureMessage
            icon={icons.mic}
            title="No te entendí"
            text={phase.message}
            primary={{ label: 'Grabar de nuevo', onPress: voice.start }}
            secondary={{ label: 'Escribirlo a mano', onPress: byHand }}
          />
        ) : null}

        {phase.name === 'denied' ? (
          <CaptureMessage
            icon={icons.mic}
            title="Necesitamos el micrófono"
            text="Para anotar con tu voz, permite el micrófono en Ajustes."
            primary={{ label: 'Abrir Ajustes', onPress: () => Linking.openSettings() }}
            secondary={{ label: 'Escribirlo a mano', onPress: byHand }}
          />
        ) : null}

        {phase.name === 'unavailable' ? (
          <CaptureMessage
            icon={icons.mic}
            title="Todavía no entiendo audios aquí"
            text="Muy pronto vas a poder anotar con tu voz desde la app. Por ahora, escríbelo a mano."
            primary={{ label: 'Escribirlo a mano', onPress: byHand }}
            secondary={{ label: 'Cerrar', onPress: () => router.back() }}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  body: { flex: 1, padding: spacing.xl },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg },
  clock: { fontFamily: fonts.semibold, fontSize: 40, lineHeight: 48, fontVariant: ['tabular-nums'], color: colors.ink },
  stop: { marginTop: spacing.xl, width: 72, height: 72, borderRadius: 36, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  stopSquare: { width: 24, height: 24, borderRadius: 6, backgroundColor: colors.surface },
  quote: { gap: spacing.sm, padding: spacing.lg, borderRadius: radii.lg, backgroundColor: colors.surfaceAlt },
  actions: { marginTop: 'auto', gap: spacing.sm },
});
