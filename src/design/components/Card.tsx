import { StyleSheet, View, type ViewProps } from 'react-native';

import { colors, radii, spacing } from '../tokens';

type Props = ViewProps & { tone?: 'plain' | 'muted' | 'brand'; padded?: boolean };

const backgrounds = { plain: colors.surface, muted: colors.surfaceAlt, brand: colors.brandTint };

export function Card({ tone = 'plain', padded = true, style, ...rest }: Props) {
  return (
    <View
      {...rest}
      style={[
        styles.card,
        { backgroundColor: backgrounds[tone], borderWidth: tone === 'plain' ? StyleSheet.hairlineWidth * 2 : 0 },
        padded && { padding: spacing.xl },
        style,
      ]}
    />
  );
}

export function ListGroup({ style, ...rest }: ViewProps) {
  return <View {...rest} style={[styles.group, style]} />;
}

const styles = StyleSheet.create({
  card: { borderRadius: radii.xl, borderColor: colors.line, gap: spacing.md },
  group: {
    borderRadius: radii.lg,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: colors.line,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
});
