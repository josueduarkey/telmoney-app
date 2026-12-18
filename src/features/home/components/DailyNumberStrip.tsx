import { StyleSheet, View } from 'react-native';

import { colors, fonts, radii, spacing, Text } from '@/design';
import type { Today } from '@/core/api/types';
import { formatMoney } from '@/lib/money';

export function DailyNumberStrip({ today }: { today: Today }) {
  if (today.disponible == null || today.por_dia == null) {
    return (
      <View style={styles.card}>
        <Text variant="callout" color={colors.inkSoft}>
          Anota el saldo de tus cuentas para calcular cuánto puedes gastar hoy.
        </Text>
      </View>
    );
  }
  const left = Math.max(today.disponible, 0);
  const ratio = today.por_dia > 0 ? Math.min(left / today.por_dia, 1) : 0;
  return (
    <View
      accessible
      accessibilityLabel={`Hoy puedes gastar ${formatMoney(left)} de ${formatMoney(today.por_dia)}`}
      style={styles.card}
    >
      <Text>
        Hoy puedes gastar <Text style={{ fontFamily: fonts.displayBold }}>{formatMoney(left)}</Text> de {formatMoney(today.por_dia)}
      </Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${ratio * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 10, padding: spacing.lg, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.line },
  track: { height: 4, borderRadius: radii.pill, backgroundColor: colors.surfaceSunken, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radii.pill, backgroundColor: colors.ink },
});
