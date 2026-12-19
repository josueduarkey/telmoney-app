import { StyleSheet, View } from 'react-native';

import { colors } from '@/design';

const shape = [0.35, 0.6, 0.85, 1, 0.85, 0.6, 0.35];

/** Bars that follow how loud the voice is, so people can see the microphone hears them. */
export function Waves({ level }: { level: number }) {
  return (
    <View style={styles.row} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {shape.map((weight, index) => (
        <View key={index} style={[styles.bar, { height: 10 + Math.round(level * 70 * weight) }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: 90, flexDirection: 'row', alignItems: 'center', gap: 8 },
  bar: { width: 8, borderRadius: 4, backgroundColor: colors.brand },
});
