import type { ReactNode } from 'react';
import { RefreshControl, ScrollView, type ScrollViewProps } from 'react-native';

import { colors, spacing } from '../tokens';

type Props = ScrollViewProps & {
  children: ReactNode;
  refreshing?: boolean;
  onRefresh?: () => void;
};

export function Screen({ children, refreshing = false, onRefresh, contentContainerStyle, ...rest }: Props) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      style={{ flex: 1, backgroundColor: colors.surface }}
      contentContainerStyle={[{ padding: spacing.xl, gap: spacing.xxl, paddingBottom: spacing.xxxl * 2 }, contentContainerStyle]}
      refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.muted} /> : undefined}
      {...rest}
    >
      {children}
    </ScrollView>
  );
}
