import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, fonts, Icon, icons, radii, Text } from '@/design';

import type { KeypadKey } from '../hooks/useAmountInput';

const rows: KeypadKey[][] = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['00', '0', 'delete'],
];

export function Keypad({ onPress }: { onPress: (key: KeypadKey) => void }) {
  return (
    <View style={styles.grid}>
      {rows.map((row) => (
        <View key={row.join()} style={styles.row}>
          {row.map((key) => (
            <Pressable
              key={key}
              accessibilityRole="button"
              accessibilityLabel={key === 'delete' ? 'Borrar' : key}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                onPress(key);
              }}
              style={({ pressed }) => [styles.key, pressed && { backgroundColor: colors.surfaceSunken }]}
            >
              {key === 'delete' ? (
                <Icon name={icons.delete} size={22} />
              ) : (
                <Text style={styles.digit}>{key}</Text>
              )}
            </Pressable>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 6 },
  row: { flexDirection: 'row', gap: 6 },
  key: { flex: 1, height: 46, borderRadius: radii.md, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  digit: { fontFamily: fonts.displaySemibold, fontSize: 22, lineHeight: 28, color: colors.ink },
});
