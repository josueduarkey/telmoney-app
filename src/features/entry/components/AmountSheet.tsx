import * as Haptics from 'expo-haptics';
import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { Button, colors, Feedback, HeaderButton, icons, spacing, Text } from '@/design';

import { useAmountInput } from '../hooks/useAmountInput';
import { AmountDisplay } from './AmountDisplay';
import { Keypad } from './Keypad';

type Props = {
  title: string;
  subtitle?: string;
  submitLabel: string;
  children?: ReactNode;
  canSubmit?: boolean;
  allowZero?: boolean;
  initialCents?: number;
  busy?: boolean;
  onSubmit: (amount: number) => Promise<unknown>;
  onClose: () => void;
};

export function AmountSheet({ title, subtitle, submitLabel, children, canSubmit = true, allowZero, initialCents = 0, busy, onSubmit, onClose }: Props) {
  const amount = useAmountInput(initialCents);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    try {
      await onSubmit(amount.amount);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onClose();
    } catch (cause) {
      setError(errorMessage(cause));
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="heading" numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text variant="caption" color={colors.muted} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={onClose} />
      </View>
      {children ? (
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.fields}>
          {children}
        </ScrollView>
      ) : null}
      <AmountDisplay amount={amount.amount} tone="expense" />
      <View style={styles.bottom}>
        {error ? <Feedback message={error} /> : null}
        <Keypad onPress={amount.press} />
        <Button label={submitLabel} loading={busy} disabled={!canSubmit || (!allowZero && amount.cents === 0)} onPress={submit} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.xl, paddingTop: spacing.xl },
  scroll: { flexGrow: 0, flexShrink: 1 },
  fields: { paddingHorizontal: spacing.xl, gap: spacing.md },
  bottom: { marginTop: 'auto', gap: spacing.md, paddingHorizontal: spacing.xl, paddingBottom: spacing.sm },
});
