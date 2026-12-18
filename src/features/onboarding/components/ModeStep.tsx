import { Pressable, StyleSheet, View } from 'react-native';

import { colors, IconTile, icons, radii, spacing, Text, tones, WhatsAppTile } from '@/design';

import type { EntryMode, Onboarding } from '../hooks';
import { StepIntro } from './StepIntro';

const modes: { value: EntryMode; title: string; text: string }[] = [
  { value: 'whatsapp', title: 'App + WhatsApp', text: 'Le escribes al chat como a un amigo y aparece aquí.' },
  { value: 'app', title: 'Solo en la app', text: 'Con el teclado, tu voz o una foto del recibo.' },
];

export function ModeStep({ flow }: { flow: Onboarding }) {
  return (
    <>
      <StepIntro title="¿Dónde quieres anotar?" subtitle="Lo cambias cuando quieras en Perfil." />
      <View accessibilityRole="radiogroup" accessibilityLabel="Dónde anotar" style={{ gap: spacing.md }}>
        {modes.map((mode) => {
          const on = flow.mode === mode.value;
          return (
            <Pressable
              key={mode.value}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              onPress={() => flow.setMode(mode.value)}
              style={({ pressed }) => [styles.option, on && styles.optionOn, pressed && { opacity: 0.8 }]}
            >
              {mode.value === 'whatsapp' ? <WhatsAppTile size={40} /> : <IconTile icon={icons.phone} tone={tones.blue} />}
              <View style={{ flex: 1 }}>
                <Text variant="bodyStrong">{mode.title}</Text>
                <Text variant="caption" color={colors.muted}>
                  {mode.text}
                </Text>
              </View>
              <View style={[styles.radio, on && styles.radioOn]} />
            </Pressable>
          );
        })}
      </View>
      <View style={styles.preview} accessibilityLabel="Así se ve">
        <Text variant="overline" color={colors.muted}>
          ASÍ SE VE
        </Text>
        {flow.mode === 'whatsapp' ? (
          <View style={{ gap: spacing.sm }}>
            <View style={[styles.bubble, styles.mine]}>
              <Text color={colors.surface}>almuerzo 3.50</Text>
            </View>
            <View style={styles.bubble}>
              <Text>Listo, lo anoté.</Text>
              <Text variant="caption" color={colors.muted}>
                Comida fuera · −$3.50
              </Text>
            </View>
          </View>
        ) : (
          <Text variant="callout" color={colors.inkSoft}>
            Toca el + para anotar. Mantenlo presionado para usar tu voz o una foto del recibo.
          </Text>
        )}
      </View>
      {flow.mode === 'whatsapp' ? (
        <Text variant="caption" color={colors.muted}>
          Al terminar te llevamos a WhatsApp para conectar tu número.
        </Text>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  option: { minHeight: 72, flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.lineStrong },
  optionOn: { borderWidth: 2, borderColor: colors.ink },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: 'rgba(11,15,13,0.32)' },
  radioOn: { borderWidth: 7, borderColor: colors.ink },
  preview: { gap: spacing.md, padding: spacing.lg, borderRadius: radii.lg, backgroundColor: colors.surfaceAlt },
  bubble: { alignSelf: 'flex-start', maxWidth: '85%', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18, borderTopLeftRadius: 4, backgroundColor: colors.surface },
  mine: { alignSelf: 'flex-end', backgroundColor: colors.ink, borderTopLeftRadius: 18, borderTopRightRadius: 4 },
});
