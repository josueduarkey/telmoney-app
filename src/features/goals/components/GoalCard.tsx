import { Pressable, View } from 'react-native';

import type { Goal } from '@/core/api/types';
import { Card, colors, ProgressBar, spacing, Text } from '@/design';
import { formatMoney } from '@/lib/money';

import { goalProgress } from '../progress';

type Props = { goal: Goal; onPress?: () => void };

export function GoalCard({ goal, onPress }: Props) {
  const progress = goalProgress(goal);
  const detail = goal.cumplida
    ? 'Meta cumplida'
    : goal.ritmo_semanal != null
      ? `${formatMoney(goal.ritmo_semanal)} por semana para llegar`
      : `Faltan ${formatMoney(Math.max(goal.meta - goal.actual, 0))}`;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.85 }}>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md }}>
          <Text variant="bodyStrong" numberOfLines={1} style={{ flex: 1 }}>
            {goal.nombre}
          </Text>
          <Text variant="caption" color={colors.muted} tabular>
            {Math.round(progress * 100)}%
          </Text>
        </View>
        <ProgressBar value={progress} color={goal.cumplida ? colors.brand : colors.accent} label={`${goal.nombre}, ${Math.round(progress * 100)}%`} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text variant="amount" tabular>
            {formatMoney(goal.actual)}{' '}
            <Text variant="caption" color={colors.muted}>
              de {formatMoney(goal.meta)}
            </Text>
          </Text>
        </View>
        <Text variant="caption" color={colors.muted}>
          {detail}
          {goal.cuenta ? ` · ${goal.cuenta}` : ''}
        </Text>
      </Card>
    </Pressable>
  );
}
