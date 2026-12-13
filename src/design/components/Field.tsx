import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { colors, fonts, radii, spacing } from '../tokens';
import { Text } from './Text';

type Props = TextInputProps & { label: string; error?: string | null };

export function Field({ label, error, style, ...rest }: Props) {
  return (
    <View style={{ gap: spacing.sm }}>
      <Text variant="caption">{label}</Text>
      <TextInput
        placeholderTextColor={colors.faint}
        style={[styles.input, !!error && { borderColor: colors.danger }, style]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.lg,
    fontSize: 17,
    fontFamily: fonts.regular,
    color: colors.ink,
  },
});
