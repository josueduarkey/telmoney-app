import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radii } from '../tokens';
import type { SegmentedProps } from './Segmented.types';
import { Text } from './Text';

export function Segmented<T extends string>({ options, value, onChange, accessibilityLabel }: SegmentedProps<T>) {
  return (
    <View accessibilityRole="tablist" accessibilityLabel={accessibilityLabel} style={styles.track}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => {
              if (selected) return;
              Haptics.selectionAsync();
              onChange(option.value);
            }}
            style={[styles.option, selected && styles.selected]}
          >
            <Text variant="caption" color={selected ? (option.color ?? colors.ink) : colors.muted} style={styles.label} numberOfLines={1}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', gap: 2, padding: 2, borderRadius: radii.pill, backgroundColor: colors.surfaceSunken },
  option: { flex: 1, height: 40, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  selected: { backgroundColor: colors.surface, boxShadow: '0 1px 2px rgba(11,15,13,0.12)' },
  label: { fontFamily: 'Inter_600SemiBold' },
});
