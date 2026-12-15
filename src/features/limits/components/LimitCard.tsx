import { Pressable, View } from 'react-native';

import type { Limit } from '@/core/api/types';
import { Card, categoryLabel, categoryStyle, colors, ProgressBar, spacing, Text } from '@/design';
import { formatMoney } from '@/lib/money';

import { limitUsage } from '../usage';

const periods: Record<string, string> = { semana: 'esta semana', mes: 'este mes' };

export function LimitCard({ limit, onPress }: { limit: Limit; onPress?: () => void }) {
  const usage = limitUsage(limit);
  const name = categoryLabel(limit.categoria) || 'Todo el gasto';
  const color = usage.over ? colors.danger : usage.ratio > 0.8 ? '#D9A406' : categoryStyle(limit.categoria).solid;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.85 }}>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md }}>
          <Text variant="bodyStrong" style={{ flex: 1 }} numberOfLines={1}>
            {name}
          </Text>
          <Text variant="caption" color={colors.muted}>
            {periods[limit.periodo] ?? limit.periodo}
          </Text>
        </View>
        <ProgressBar value={usage.ratio} color={color} label={`${name}, ${Math.round(usage.ratio * 100)}% usado`} />
        <Text variant="caption" color={usage.over ? colors.danger : colors.muted}>
          {usage.over
            ? `Te pasaste ${formatMoney(-usage.left)} de ${formatMoney(usage.cap)}`
            : `Te quedan ${formatMoney(usage.left)} de ${formatMoney(usage.cap)}`}
        </Text>
      </Card>
    </Pressable>
  );
}
