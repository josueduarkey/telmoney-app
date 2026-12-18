import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { Button, colors, Feedback, Icon, icons, radii, spacing, Text } from '@/design';
import {
  AccountsStep,
  ctaLabel,
  DoneStep,
  firstName,
  GoalStep,
  ModeStep,
  PayStep,
  StepHeader,
  stepNote,
  summaryRows,
  useOnboarding,
  WelcomeStep,
  type Goal,
} from '@/features/onboarding';
import { useLinkWhatsApp } from '@/features/session';

const DONE = 6;

export default function WelcomeScreen() {
  const flow = useOnboarding();
  const link = useLinkWhatsApp();
  const [step, setStep] = useState(1);
  const [lastGoal, setLastGoal] = useState<Goal | null>(null);
  const [payWasSkipped, setPayWasSkipped] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const name = firstName(flow.name);
  const note = stepNote(step, flow, lastGoal);

  const go = (next: number) => {
    setError(null);
    setLastGoal(null);
    setStep(next);
  };

  const finish = async (skipPay: boolean) => {
    setError(null);
    try {
      await flow.save({ skipPay });
      setPayWasSkipped(skipPay);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      go(DONE);
    } catch (cause) {
      setError(errorMessage(cause));
    }
  };

  const next = () => (step === 5 ? finish(false) : go(step + 1));
  const skip = step === 2 || step === 3 ? () => go(step + 1) : step === 5 ? () => finish(true) : undefined;

  const connectWhatsApp = async () => {
    setError(null);
    try {
      await link.mutateAsync();
      router.back();
    } catch (cause) {
      setError(errorMessage(cause));
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        {step < DONE ? <StepHeader step={step} onBack={step > 1 ? () => go(step - 1) : undefined} onSkip={flow.saving ? undefined : skip} /> : null}
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          {step === 1 ? <WelcomeStep flow={flow} /> : null}
          {step === 2 ? (
            <GoalStep
              flow={{
                ...flow,
                toggleGoal: (goal) => {
                  setLastGoal(flow.goals.includes(goal) ? null : goal);
                  flow.toggleGoal(goal);
                },
              }}
              firstName={name}
            />
          ) : null}
          {step === 3 ? <AccountsStep flow={flow} /> : null}
          {step === 4 ? <ModeStep flow={flow} /> : null}
          {step === 5 ? <PayStep flow={flow} /> : null}
          {step === DONE ? <DoneStep name={name} rows={summaryRows(flow, payWasSkipped)} /> : null}
        </ScrollView>

        <View style={styles.footer}>
          {error ? <Feedback message={error} /> : null}
          {!error && note ? (
            <View accessibilityLiveRegion="polite" style={[styles.note, note.tone === 'good' ? styles.good : styles.hint]}>
              <Icon name={note.tone === 'good' ? icons.check : icons.help} size={16} color={note.tone === 'good' ? colors.brandDark : colors.inkSoft} />
              <Text variant="caption" color={note.tone === 'good' ? colors.brandDark : colors.inkSoft} style={{ flex: 1 }}>
                {note.text}
              </Text>
            </View>
          ) : null}
          {step < DONE ? (
            <Button label={ctaLabel(step, flow)} loading={flow.saving} onPress={next} />
          ) : flow.mode === 'whatsapp' ? (
            <>
              <Button label="Conectar WhatsApp" loading={link.isPending} onPress={connectWhatsApp} />
              <Button label="Ir a mi inicio" variant="ghost" onPress={() => router.back()} />
            </>
          ) : (
            <Button label="Ir a mi inicio" onPress={() => router.back()} />
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  body: { padding: spacing.xl, paddingTop: spacing.xxl, gap: spacing.xl },
  footer: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.md, gap: spacing.sm },
  note: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, borderRadius: radii.md },
  good: { backgroundColor: colors.brandTint },
  hint: { backgroundColor: colors.surfaceAlt },
});
