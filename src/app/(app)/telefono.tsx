import { useAuth } from '@clerk/expo';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, colors, IconTile, icons, spacing, Text } from '@/design';
import { PhoneVerification } from '@/features/phone';

/** Everyone without a confirmed number passes here once, whatever way they signed in. */
export default function PhoneScreen() {
  const { signOut } = useAuth();
  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          <IconTile icon={icons.phone} tone={{ tint: colors.brandTint, text: colors.brandDark }} size={56} />
          <View style={{ gap: spacing.sm }}>
            <Text variant="title" accessibilityRole="header">
              Confirma tu celular
            </Text>
            <Text variant="callout" color={colors.muted}>
              Te mandamos un código por SMS para saber que el número es tuyo. Lo pedimos una sola vez.
            </Text>
          </View>
          <PhoneVerification />
        </ScrollView>
        <Button label="Cerrar sesión" variant="ghost" onPress={() => signOut()} style={styles.signOut} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  body: { padding: spacing.xxl, gap: spacing.xl },
  signOut: { marginHorizontal: spacing.xxl, marginBottom: spacing.md },
});
