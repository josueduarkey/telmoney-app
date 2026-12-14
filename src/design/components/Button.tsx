import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View, type PressableProps } from 'react-native';

import { colors, radii, spacing, touchTarget } from '../tokens';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

type Variant = 'primary' | 'secondary' | 'tonal' | 'ghost' | 'danger' | 'dangerText';

type Props = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: Variant;
  icon?: IconName;
  leading?: ReactNode;
  loading?: boolean;
  size?: 'md' | 'lg';
};

const palette: Record<Variant, { bg: string; fg: string; border: string }> = {
  primary: { bg: colors.ink, fg: '#FFFFFF', border: colors.ink },
  secondary: { bg: colors.surface, fg: colors.ink, border: colors.lineStrong },
  tonal: { bg: colors.surfaceSunken, fg: colors.ink, border: colors.surfaceSunken },
  ghost: { bg: 'transparent', fg: colors.ink, border: 'transparent' },
  danger: { bg: colors.surface, fg: colors.danger, border: colors.lineStrong },
  dangerText: { bg: 'transparent', fg: colors.danger, border: 'transparent' },
};

export function Button({ label, variant = 'primary', icon, leading, loading, size = 'lg', disabled, onPress, style, ...rest }: Props) {
  const tone = palette[variant];
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      disabled={inactive}
      onPress={(event) => {
        Haptics.selectionAsync();
        onPress?.(event);
      }}
      style={(state) => [
        styles.base,
        { height: size === 'lg' ? 52 : touchTarget, backgroundColor: tone.bg, borderColor: tone.border },
        (state.pressed || inactive) && { opacity: inactive ? 0.4 : 0.75 },
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={tone.fg} />
      ) : (
        <View style={styles.content}>
          {leading ?? (icon && <Icon name={icon} size={18} color={tone.fg} weight="semibold" />)}
          <Text variant="bodyStrong" color={tone.fg} style={{ fontSize: size === 'lg' ? 16 : 15 }}>
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
