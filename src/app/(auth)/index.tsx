import * as WebBrowser from 'expo-web-browser';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, colors, Feedback, Field, GoogleLogo, icons, Logo, spacing, Text } from '@/design';
import { useEmailCode, useGoogleSignIn } from '@/features/auth';

WebBrowser.maybeCompleteAuthSession();

export default function SignInScreen() {
  const email = useEmailCode();
  const google = useGoogleSignIn();
  const error = email.error ?? google.error;

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior="padding" style={styles.flex}>
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.hero}>
            <View style={styles.brand}>
              <Logo size={36} />
            </View>
            <Text variant="title" accessibilityRole="header">
              {titles[email.step]}
            </Text>
            {email.step === 'email' ? null : (
              <Text variant="callout" color={colors.muted}>
                {email.step === 'password'
                  ? `No hay cuenta con ${email.email.trim()}. Crea una contraseña para abrirla.`
                  : `Te mandamos un código de 6 dígitos a ${email.email.trim()}.`}
              </Text>
            )}
          </View>

          {email.step === 'email' ? <EmailStep {...email} /> : email.step === 'password' ? <PasswordStep {...email} /> : <CodeStep {...email} />}

          {error ? <Feedback message={error} /> : null}

          {email.step === 'email' ? (
            <View style={styles.alt}>
              <View style={styles.divider}>
                <View style={styles.line} />
                <Text variant="caption" color={colors.muted}>
                  o
                </Text>
                <View style={styles.line} />
              </View>
              <Button label="Seguir con Google" variant="secondary" leading={<GoogleLogo />} loading={google.busy} onPress={google.signIn} />
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
      <Text variant="footnote" color={colors.faint} align="center" style={styles.footer}>
        Telmoney no mueve tu dinero. Solo te ayuda a verlo claro.
      </Text>
    </SafeAreaView>
  );
}

type Flow = ReturnType<typeof useEmailCode>;

const titles: Record<Flow['step'], string> = {
  email: 'Tus gastos, claros y al día',
  password: 'Crea tu cuenta',
  code: 'Revisa tu correo',
};

function EmailStep({ email, setEmail, sendCode, busy }: Flow) {
  return (
    <View style={styles.form}>
      <Field
        label="Correo"
        value={email}
        onChangeText={setEmail}
        placeholder="nombre@correo.com"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        textContentType="emailAddress"
        returnKeyType="send"
        onSubmitEditing={sendCode}
      />
      <Button label="Continuar" icon={icons.mail} loading={busy} disabled={!email.trim()} onPress={sendCode} />
    </View>
  );
}

function PasswordStep({ password, setPassword, createAccount, restart, busy }: Flow) {
  return (
    <View style={styles.form}>
      <Field
        label="Contraseña"
        value={password}
        onChangeText={setPassword}
        placeholder="Al menos 8 caracteres"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="send"
        onSubmitEditing={createAccount}
        autoFocus
      />
      <Button label="Crear cuenta" loading={busy} disabled={!password} onPress={createAccount} />
      <Button label="Usar otro correo" variant="ghost" disabled={busy} onPress={restart} />
    </View>
  );
}

function CodeStep({ verify, restart, busy }: Flow) {
  return (
    <View style={styles.form}>
      <Field
        label="Código"
        placeholder="123456"
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        maxLength={6}
        autoFocus
        onChangeText={(value) => {
          if (value.length === 6) verify(value);
        }}
      />
      <Button label="Usar otro correo" variant="ghost" disabled={busy} onPress={restart} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  flex: { flex: 1 },
  body: { flexGrow: 1, paddingHorizontal: spacing.xxl, paddingTop: spacing.xxxl, paddingBottom: spacing.xxl, gap: spacing.xxxl },
  hero: { gap: spacing.sm },
  brand: { marginBottom: spacing.xxxl + spacing.lg },
  footer: { paddingHorizontal: spacing.xxl, paddingBottom: spacing.lg },
  form: { gap: spacing.lg },
  alt: { gap: spacing.lg },
  divider: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  line: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: colors.lineStrong },
});
