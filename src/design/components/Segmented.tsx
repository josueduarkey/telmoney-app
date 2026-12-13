import { Pressable, View } from 'react-native';

import { colors, radii } from '../tokens';
import type { SegmentedProps } from './Segmented.types';
import { Text } from './Text';

export function Segmented<T extends string>({ options, value, onChange, accessibilityLabel }: SegmentedProps<T>) {
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={{ flexDirection: 'row', padding: 2, borderRadius: radii.pill, backgroundColor: colors.surfaceSunken }}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.value)}
            style={{ flex: 1, height: 36, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: selected ? colors.surface : 'transparent' }}
          >
            <Text variant="caption">{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
