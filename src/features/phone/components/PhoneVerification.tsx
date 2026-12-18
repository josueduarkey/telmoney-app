import { StyleSheet, TextInput, View } from 'react-native';

import { Button, colors, Feedback, fonts, radii, spacing, Text } from '@/design';
import { formatPhone } from '@/lib/phone';

import { usePhoneVerification } from '../usePhoneVerification';

/** The number, then the SMS code. Clerk sends the SMS; Telmoney only keeps a number that was confirmed. */
export function PhoneVerification() {
  const flow = usePhoneVerification();

  if (flow.step === 'code') {
    return (
      <View style={styles.wrap}>
        <Text variant="callout" color={colors.muted}>
          Te mandamos un código por SMS a {flow.e164 ? formatPhone(flow.e164) : flow.number}.
        </Text>
        <TextInput
          value={flow.code}
          onChangeText={(code) => flow.setCode(code.replace(/\D/g, '').slice(0, 6))}
          placeholder="000000"
          placeholderTextColor={colors.faint}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          autoFocus
          accessibilityLabel="Código de 6 dígitos"
          maxLength={6}
          style={[styles.input, styles.code]}
        />
        {flow.error ? <Feedback message={flow.error} /> : null}
        <Button label="Confirmar" loading={flow.busy} disabled={flow.code.length < 6} onPress={flow.confirm} />
        <View style={styles.row}>
          <Button
            label={flow.wait > 0 ? `Reenviar en ${flow.wait} s` : 'Reenviar código'}
            variant="ghost"
            size="md"
            disabled={flow.wait > 0 || flow.busy}
            onPress={flow.resend}
            style={{ flex: 1 }}
          />
          <Button label="Cambiar número" variant="ghost" size="md" disabled={flow.busy} onPress={flow.changeNumber} style={{ flex: 1 }} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <View style={styles.field}>
        <Text variant="caption">Tu número de celular</Text>
        <View style={styles.phoneRow}>
          <View style={styles.prefix} accessibilityElementsHidden importantForAccessibility="no">
            <Text variant="bodyStrong">+503</Text>
          </View>
          <TextInput
            value={flow.number}
            onChangeText={flow.setNumber}
            placeholder="7000 0000"
            placeholderTextColor={colors.faint}
            keyboardType="phone-pad"
            textContentType="telephoneNumber"
            autoComplete="tel"
            accessibilityLabel="Número de celular, ocho dígitos"
            maxLength={18}
            style={[styles.input, { flex: 1 }]}
          />
        </View>
        <Text variant="footnote" color={colors.muted}>
          Si no es de El Salvador, escríbelo con + y el código de país.
        </Text>
      </View>
      {flow.error ? <Feedback message={flow.error} /> : null}
      <Button label="Enviar código por SMS" loading={flow.busy} disabled={!flow.number.trim()} onPress={flow.sendCode} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  field: { gap: spacing.sm },
  phoneRow: { flexDirection: 'row', gap: spacing.sm },
  prefix: {
    height: 52,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surfaceAlt,
    justifyContent: 'center',
  },
  input: {
    height: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.lg,
    fontFamily: fonts.regular,
    fontSize: 17,
    color: colors.ink,
  },
  code: { textAlign: 'center', letterSpacing: 8, fontFamily: fonts.semibold, fontSize: 24 },
  row: { flexDirection: 'row', gap: spacing.sm },
});
