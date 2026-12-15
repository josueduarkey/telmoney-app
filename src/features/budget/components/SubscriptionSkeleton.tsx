import { StyleSheet, View } from 'react-native';

import { Bone, colors, radii, Skeleton, SkeletonRows, spacing, Text } from '@/design';

const legend = ['44%', '36%', '28%'] as const;

/** The subscriptions section while it loads: the monthly total card and a short list. */
export function SubscriptionSkeleton() {
  return (
    <View style={styles.section}>
      <Text variant="heading" accessibilityRole="header">
        Suscripciones
      </Text>
      <Skeleton style={styles.section}>
        <View style={styles.total}>
          <Bone width={90} height={10} lineHeight={14} />
          <Bone width={130} height={26} radius={8} lineHeight={34} />
          <Bone height={8} radius={radii.pill} />
          {legend.map((width) => (
            <View key={width} style={styles.legendItem}>
              <Bone width={10} height={10} radius={5} />
              <Bone width={width} height={10} lineHeight={18} />
            </View>
          ))}
        </View>
        <SkeletonRows count={2} />
      </Skeleton>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.lg },
  total: { gap: spacing.md, padding: spacing.xl, borderRadius: radii.xl, backgroundColor: colors.surfaceAlt },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
