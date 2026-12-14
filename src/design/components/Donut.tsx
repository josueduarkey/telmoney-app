import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { colors } from '../tokens';

export type DonutSlice = { key: string; value: number; color: string };

type Props = {
  slices: DonutSlice[];
  size?: number;
  thickness?: number;
  selected?: string | null;
  children?: ReactNode;
};

const GAP = 2;

export function Donut({ slices, size = 200, thickness = 22, selected, children }: Props) {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = slices.reduce((sum, slice) => sum + Math.max(slice.value, 0), 0);
  const visible = slices.filter((slice) => slice.value > 0);
  const gap = visible.length > 1 ? GAP : 0;
  let offset = 0;

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={colors.surfaceAlt} strokeWidth={thickness} />
        {total > 0
          ? visible.map((slice) => {
              const length = (slice.value / total) * circumference;
              const dash = Math.max(length - gap, 0.1);
              const circle = (
                <Circle
                  key={slice.key}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={slice.color}
                  strokeOpacity={selected && selected !== slice.key ? 0.25 : 1}
                  strokeWidth={thickness}
                  strokeDasharray={`${dash} ${circumference - dash}`}
                  strokeDashoffset={-offset}
                />
              );
              offset += length;
              return circle;
            })
          : null}
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.center]} pointerEvents="none">
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center', gap: 2, padding: 28 },
});
