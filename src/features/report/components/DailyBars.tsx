import { View } from 'react-native';

import { colors, radii, spacing, Text } from '@/design';
import { parseISODate } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

const initials = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const HEIGHT = 96;

export function DailyBars({ days }: { days: { day: string; total: number }[] }) {
  const max = Math.max(...days.map((d) => d.total), 1);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm, height: HEIGHT + 24 }}>
      {days.map((d, index) => {
        const date = parseISODate(d.day);
        const today = index === days.length - 1;
        return (
          <View
            key={d.day}
            accessible
            accessibilityLabel={`${date.getDate()}: ${formatMoney(d.total)}`}
            style={{ flex: 1, alignItems: 'center', gap: spacing.xs }}
          >
            <View
              style={{
                width: '100%',
                height: Math.max((d.total / max) * HEIGHT, 4),
                borderRadius: radii.sm - 4,
                backgroundColor: today ? colors.brand : colors.surfaceSunken,
              }}
            />
            <Text variant="footnote" color={today ? colors.ink : colors.muted}>
              {initials[date.getDay()]}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
