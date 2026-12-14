import type { ReactNode } from 'react';
import { Platform, RefreshControl, ScrollView, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '../tokens';
import { useBottomSpace } from './BottomSpace';

type Props = ScrollViewProps & {
  children: ReactNode;
  refreshing?: boolean;
  onRefresh?: () => void;
  headerless?: boolean;
};

export function Screen({ children, refreshing = false, onRefresh, contentContainerStyle, headerless, ...rest }: Props) {
  const bottomSpace = useBottomSpace();
  const insets = useSafeAreaInsets();
  const scroll = (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      style={{ flex: 1, backgroundColor: colors.surface }}
      contentContainerStyle={[{ padding: spacing.xl, gap: spacing.xxl, paddingBottom: spacing.xxxl * 2 + bottomSpace }, contentContainerStyle]}
      refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.muted} /> : undefined}
      {...rest}
    >
      {children}
    </ScrollView>
  );
  if (!headerless || Platform.OS === 'ios') return scroll;
  return <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: colors.surface }}>{scroll}</View>;
}
