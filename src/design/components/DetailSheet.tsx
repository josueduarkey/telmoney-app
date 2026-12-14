import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radii, spacing } from '../tokens';
import { HeaderButton } from './HeaderButton';
import { icons } from './icons';
import { Text } from './Text';

type Props = {
  leading?: ReactNode;
  title: string;
  subtitle?: string;
  amount: string;
  amountNote?: string;
  rows: [string, string][];
  children?: ReactNode;
  onClose: () => void;
};

export function DetailSheet({ leading, title, subtitle, amount, amountNote, rows, children, onClose }: Props) {
  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        {leading}
        <View style={styles.title}>
          <Text variant="heading" accessibilityRole="header" numberOfLines={2}>
            {title}
          </Text>
          {subtitle ? (
            <Text variant="caption" color={colors.muted} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={onClose} />
      </View>
      <View style={styles.amount}>
        <Text variant="title" tabular>
          {amount}
        </Text>
        {amountNote ? (
          <Text color={colors.muted} tabular>
            {amountNote}
          </Text>
        ) : null}
      </View>
      {rows.length ? (
        <View style={styles.table}>
          {rows.map(([label, value], index) => (
            <View key={label} style={[styles.row, index > 0 && styles.divider]}>
              <Text color={colors.muted}>{label}</Text>
              <Text style={styles.value} numberOfLines={1}>
                {value}
              </Text>
            </View>
          ))}
        </View>
      ) : null}
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.surface, paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, gap: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  title: { flex: 1, gap: 2 },
  amount: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', gap: spacing.sm },
  table: { borderWidth: 1, borderColor: colors.line, borderRadius: radii.lg, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, minHeight: 48, paddingHorizontal: 14, paddingVertical: 10 },
  divider: { borderTopWidth: 1, borderTopColor: colors.line },
  value: { flexShrink: 1, fontFamily: fonts.medium, textAlign: 'right' },
});
