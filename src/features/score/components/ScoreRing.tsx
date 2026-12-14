import { colors, Donut, Text } from '@/design';

import { scoreLevel, type ScoreLevel } from '../level';

const ringColor: Record<ScoreLevel, string> = { good: colors.brand, fair: '#D9A406', low: colors.danger };

export function ScoreRing({ score }: { score: number }) {
  const value = Math.min(Math.max(score, 0), 100);
  return (
    <Donut
      size={180}
      thickness={10}
      slices={[
        { key: 'score', value, color: ringColor[scoreLevel(value)] },
        { key: 'rest', value: 100 - value, color: colors.surfaceSunken },
      ]}
    >
      <Text variant="display" tabular accessibilityLabel={`Puntaje ${value} de 100`}>
        {value}
      </Text>
      <Text variant="caption" color={colors.muted}>
        de 100
      </Text>
    </Donut>
  );
}
