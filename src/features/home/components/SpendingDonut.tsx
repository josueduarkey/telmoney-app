import { categoryLabel, categoryStyle, colors, Donut, Money, Text } from '@/design';
import type { CategorySlice } from '@/features/movements';
import type { SpendingPeriod } from '@/lib/dates';

import { percent, periodCaption } from '../useSpending';

type Props = {
  period: SpendingPeriod;
  spending: { total: number; slices: CategorySlice[] };
  selected: string | null;
  size?: number;
  thickness?: number;
  /** Replaces the period's caption, as for a picked range. */
  caption?: string;
};

export function SpendingDonut({ period, spending, selected, size, thickness, caption }: Props) {
  const current = spending.slices.find((slice) => slice.name === selected);
  return (
    <Donut
      size={size}
      thickness={thickness}
      slices={spending.slices.map((slice) => ({ key: slice.name, value: slice.amount, color: categoryStyle(slice.name).solid }))}
      selected={selected}
    >
      <Money amount={current?.amount ?? spending.total} variant="title" />
      <Text variant="caption" color={colors.muted} align="center" style={{ maxWidth: 150 }}>
        {current ? `${percent(current.share)} · ${categoryLabel(current.name)}` : (caption ?? periodCaption(period, spending.total))}
      </Text>
    </Donut>
  );
}
