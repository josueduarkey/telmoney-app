import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { Button, Chip, colors, Feedback, Field, icons, Segmented, spacing, Text } from '@/design';
import { accountIcon } from '@/features/accounts';
import { AccountDraftRow, accountPresets, frequencyHint, useOnboarding, type Frequency } from '@/features/onboarding';

const frequencies: { value: Frequency; label: string }[] = [
  { value: 'quincenal', label: 'Quincenal' },
  { value: 'mensual', label: 'Mensual' },
  { value: 'semanal', label: 'Semanal' },
];

export default function WelcomeScreen() {
  const flow = useOnboarding();
  const [step, setStep] = useState<'accounts' | 'income'>('accounts');
  const [error, setError] = useState<string | null>(null);

  const finish = async () => {
    setError(null);
    try {
      await flow.save();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch (cause) {
      setError(errorMessage(cause));
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          <Text variant="overline" color={colors.brandDark}>
            {step === 'accounts' ? 'PASO 1 DE 2' : 'PASO 2 DE 2'}
          </Text>
          {step === 'accounts' ? (
            <>
              <View style={styles.hero}>
                <Text variant="title" accessibilityRole="header">
                  ¿Qué cuentas usas?
                </Text>
                <Text variant="callout" color={colors.muted}>
                  Agrega dónde tienes tu dinero y cuánto hay hoy. Puedes cambiarlo después.
                </Text>
              </View>
              <View style={styles.chips}>
                {accountPresets.map((preset) => (
                  <Chip
                    key={preset.kind}
                    label={preset.name}
                    icon={accountIcon({ tipo: preset.kind, nombre: preset.name })}
                    onPress={() => flow.addAccount(preset.kind, preset.name)}
                  />
                ))}
                <Chip label="Otra" icon={icons.plus} onPress={() => flow.addAccount('bank', '')} />
              </View>
              <View style={{ gap: spacing.md }}>
                {flow.accounts.map((draft) => (
                  <AccountDraftRow
                    key={draft.id}
                    draft={draft}
                    onChange={(changes) => flow.updateAccount(draft.id, changes)}
                    onRemove={() => flow.removeAccount(draft.id)}
                  />
                ))}
              </View>
            </>
          ) : (
            <>
              <View style={styles.hero}>
                <Text variant="title" accessibilityRole="header">
                  ¿Cuánto te pagan?
                </Text>
                <Text variant="callout" color={colors.muted}>
                  Con esto calculamos cuánto puedes gastar cada día.
                </Text>
              </View>
              <Field label="Nombre" value={flow.income.name} onChangeText={(name) => flow.setIncome({ ...flow.income, name })} maxLength={40} />
              <Field
                label="Monto de cada pago"
                value={flow.income.amount}
                onChangeText={(amount) => flow.setIncome({ ...flow.income, amount })}
                keyboardType="decimal-pad"
                placeholder="0.00"
              />
              <Segmented
                options={frequencies}
                value={flow.income.frequency}
                onChange={(frequency) => flow.setIncome({ ...flow.income, frequency })}
                accessibilityLabel="Cada cuánto te pagan"
              />
              <Text variant="caption" color={colors.muted}>
                {frequencyHint[flow.income.frequency]}
              </Text>
            </>
          )}
          {error ? <Feedback message={error} /> : null}
        </ScrollView>

        <View style={styles.actions}>
          {step === 'accounts' ? (
            <>
              <Button label="Continuar" onPress={() => setStep('income')} />
              <Button label="Ahora no" variant="ghost" onPress={() => router.back()} />
            </>
          ) : (
            <>
              <Button label="Listo" icon={icons.check} loading={flow.saving} onPress={finish} />
              <Button label="Atrás" variant="ghost" disabled={flow.saving} onPress={() => setStep('accounts')} />
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  body: { padding: spacing.xxl, gap: spacing.xl },
  hero: { gap: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  actions: { paddingHorizontal: spacing.xxl, paddingBottom: spacing.lg, gap: spacing.sm },
});
