import { useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { colors, fonts, spacing, Text } from '@/design';
import { parseISODate } from '@/lib/dates';
import { formatMoney } from '@/lib/money';

const BAR_HEIGHT = 110;
const FILLED = '#C9CDCB';

type Props = {
  days: { day: string; total: number }[];
  selected: string;
  onSelect: (day: string) => void;
  today: string;
};

export function DayBars({ days, selected, onSelect, today }: Props) {
  const max = Math.max(...days.map((day) => day.total), 1);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const revealed = useRef(false);
  return (
    <ScrollView ref={scrollRef} horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.row}>
      {days.map(({ day, total }) => {
        const on = day === selected;
        const future = day > today;
        const date = parseISODate(day).getDate();
        return (
          <Pressable
            key={day}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            accessibilityLabel={`Día ${date}: ${future ? 'aún no llega' : formatMoney(total)}`}
            onPress={() => onSelect(day)}
            onLayout={
              on && !revealed.current
                ? (event) => {
                    revealed.current = true;
                    scrollRef.current?.scrollTo({ x: Math.max(0, event.nativeEvent.layout.x - spacing.xxxl * 3), animated: false });
                  }
                : undefined
            }
            style={styles.day}
          >
            <View
              style={[
                styles.bar,
                { height: total ? Math.max(4, (total / max) * BAR_HEIGHT) : 2 },
                { backgroundColor: on ? colors.ink : total ? FILLED : colors.surfaceSunken },
              ]}
            />
            <Text variant="footnote" color={on ? colors.ink : colors.muted} tabular style={{ fontFamily: on ? fonts.semibold : fonts.medium }}>
              {date}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0, marginHorizontal: -spacing.xl },
  row: { paddingHorizontal: spacing.lg, alignItems: 'flex-end' },
  day: { width: 44, height: 140, alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  bar: { width: 24, borderRadius: 6 },
});
