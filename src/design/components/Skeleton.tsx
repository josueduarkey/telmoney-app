import { useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, View, type DimensionValue, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radii, spacing } from '../tokens';
import { ListGroup } from './Card';

// One pulse for every skeleton on screen, so blocks that appear together also fade together.
const pulse = new Animated.Value(1);
let users = 0;
let loop: Animated.CompositeAnimation | null = null;

function useSharedPulse(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    users += 1;
    if (users === 1) {
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 0.5, duration: 750, useNativeDriver: true }),
          Animated.timing(pulse, { toValue: 1, duration: 750, useNativeDriver: true }),
        ]),
      );
      loop.start();
    }
    return () => {
      users -= 1;
      if (users === 0) {
        loop?.stop();
        loop = null;
        pulse.setValue(1);
      }
    };
  }, [enabled]);
}

function useReduceMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((value) => live && setReduce(value));
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduce);
    return () => {
      live = false;
      subscription.remove();
    };
  }, []);
  return reduce;
}

/** Wraps the placeholder shapes of something that is loading. Screen readers hear a single "Cargando". */
export function Skeleton({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const still = useReduceMotion();
  useSharedPulse(!still);
  return (
    <Animated.View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Cargando"
      accessibilityState={{ busy: true }}
      style={[style, { opacity: still ? 1 : pulse }]}
    >
      {children}
    </Animated.View>
  );
}

type BoneProps = {
  width?: DimensionValue;
  height?: number;
  radius?: number;
  /** The line height of the text it stands for, so the layout does not jump when the text arrives. */
  lineHeight?: number;
  style?: StyleProp<ViewStyle>;
};

/** A gray block the size of the text or shape that will replace it. Use it inside a `Skeleton`. */
export function Bone({ width = '100%', height = 12, radius = 6, lineHeight, style }: BoneProps) {
  const margin = lineHeight ? Math.max(0, (lineHeight - height) / 2) : 0;
  return <View style={[{ width, height, borderRadius: radius, marginVertical: margin, backgroundColor: colors.skeleton }, style]} />;
}

const titleWidths: DimensionValue[] = ['62%', '48%', '70%', '55%'];

/** Rows with an icon tile, two lines and an amount, like movements and accounts. Use it inside a `Skeleton`. */
export function SkeletonRows({ count = 3 }: { count?: number }) {
  return (
    <ListGroup>
      {Array.from({ length: count }, (_, index) => (
        <View key={index} style={[styles.row, index > 0 && styles.divider]}>
          <Bone width={40} height={40} radius={radii.md - 2} />
          <View style={styles.lines}>
            <Bone width={titleWidths[index % titleWidths.length]} height={13} />
            <Bone width="38%" height={10} />
          </View>
          <Bone width={56} height={13} />
        </View>
      ))}
    </ListGroup>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 64, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  divider: { borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: colors.line },
  lines: { flex: 1, gap: spacing.sm },
});
