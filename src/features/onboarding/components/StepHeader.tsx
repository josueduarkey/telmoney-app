import { Pressable, StyleSheet, View } from 'react-native';

import { colors, fonts, HeaderButton, icons, LogoTile, spacing, Text } from '@/design';

export const STEP_COUNT = 5;

const captions: Record<number, string> = {
  1: 'Paso 1 de 5 · menos de un minuto',
  2: 'Paso 2 de 5',
  3: 'Paso 3 de 5 · vas a la mitad',
  4: 'Paso 4 de 5 · casi listo',
  5: 'Paso 5 de 5 · el último',
};

type Props = { step: number; onBack?: () => void; onSkip?: () => void };

export function StepHeader({ step, onBack, onSkip }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {onBack ? <HeaderButton icon={icons.back} label="Atrás" onPress={onBack} /> : <LogoTile size={32} />}
        <View
          accessibilityRole="progressbar"
          accessibilityLabel={`Paso ${step} de ${STEP_COUNT}`}
          accessibilityValue={{ min: 1, max: STEP_COUNT, now: step }}
          style={styles.bars}
        >
          {Array.from({ length: STEP_COUNT }, (_, index) => (
            <View key={index} style={styles.track}>
              <View style={[styles.fill, { width: index + 1 < step ? '100%' : index + 1 === step ? '50%' : '0%' }]} />
            </View>
          ))}
        </View>
        {onSkip ? (
          <Pressable accessibilityRole="button" onPress={onSkip} hitSlop={8} style={styles.skip}>
            <Text variant="callout" color={colors.muted} style={{ fontFamily: fonts.semibold }}>
              Saltar
            </Text>
          </Pressable>
        ) : (
          <View style={styles.skip} />
        )}
      </View>
      <Text variant="footnote" color={colors.muted}>
        {captions[step]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm, paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 44 },
  bars: { flex: 1, flexDirection: 'row', gap: 6 },
  track: { flex: 1, height: 4, borderRadius: 2, backgroundColor: colors.surfaceSunken, overflow: 'hidden' },
  fill: { height: 4, borderRadius: 2, backgroundColor: colors.ink },
  skip: { minWidth: 56, minHeight: 44, alignItems: 'flex-end', justifyContent: 'center' },
});
