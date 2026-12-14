import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { colors, spacing, Text } from '@/design';

export function PickerRow({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {label ? (
        <Text variant="footnote" color={colors.muted} style={styles.label}>
          {label}
        </Text>
      ) : null}
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: spacing.sm, paddingHorizontal: spacing.xl, alignItems: 'center' },
  label: { width: 44, fontFamily: 'Inter_600SemiBold' },
});
