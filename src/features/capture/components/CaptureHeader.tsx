import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { colors, HeaderButton, icons, spacing, Text } from '@/design';

export function CaptureHeader({ title, color = colors.ink }: { title: string; color?: string }) {
  return (
    <View style={styles.row}>
      <HeaderButton icon={icons.close} label="Cerrar" onPress={() => router.back()} />
      <Text variant="heading" color={color} accessibilityRole="header">
        {title}
      </Text>
      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md, minHeight: 56 },
  spacer: { width: 44 },
});
