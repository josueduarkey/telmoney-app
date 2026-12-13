import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../tokens';
import { Icon } from './Icon';
import { icons } from './icons';
import { Text } from './Text';

type Props = {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  first?: boolean;
  chevron?: boolean;
  onPress?: () => void;
};

export function ListRow({ title, subtitle, leading, trailing, first, chevron, onPress }: Props) {
  const content = (
    <>
      {leading}
      <View style={styles.text}>
        <Text numberOfLines={1}>{title}</Text>
        {subtitle ? (
          <Text variant="caption" color={colors.muted} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {trailing}
      {chevron && <Icon name={icons.chevron} size={14} color={colors.faint} />}
    </>
  );
  const rowStyle = [styles.row, !first && styles.divider];
  if (!onPress) return <View style={rowStyle}>{content}</View>;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [rowStyle, pressed && styles.pressed]}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 64,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
  },
  divider: { borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: colors.line },
  pressed: { backgroundColor: colors.surfaceAlt },
  text: { flex: 1, minWidth: 0, gap: 3 },
});
