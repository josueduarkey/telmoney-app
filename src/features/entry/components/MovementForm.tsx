import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { useOpenOnce } from '@/core/navigation/useOpenOnce';
import type { Movement, MovementType, NewMovement } from '@/core/api/types';
import { Button, colors, fonts, HeaderButton, icons, radii, Segmented, spacing, Text } from '@/design';
import { useActiveAccounts } from '@/features/accounts';
import { forgetCreatedCategory, useCategories, useCreatedCategory } from '@/features/categories';
import { toCents } from '@/lib/money';

import { entryError, entryHint } from '../hint';
import { useAmountInput } from '../hooks/useAmountInput';
import { useEntryForm } from '../hooks/useEntryForm';
import { AccountPicker } from './AccountPicker';
import { AmountDisplay } from './AmountDisplay';
import { CategoryPicker } from './CategoryPicker';
import { DateChip } from './DateChip';
import { Keypad } from './Keypad';

const types: { value: MovementType; label: string; color: string }[] = [
  { value: 'expense', label: 'Gasto', color: colors.ink },
  { value: 'income', label: 'Ingreso', color: colors.brandDark },
  { value: 'transfer', label: 'Transferencia', color: colors.transfer },
];

const saveLabels: Record<MovementType, string> = {
  expense: 'Guardar gasto',
  income: 'Guardar ingreso',
  transfer: 'Guardar transferencia',
};

type Props = {
  title: string;
  initial?: Movement;
  busy?: boolean;
  onSubmit: (movement: NewMovement) => Promise<unknown>;
  onClose: () => void;
  onDelete?: () => void;
};

export function MovementForm({ title, initial, busy, onSubmit, onClose, onDelete }: Props) {
  const amount = useAmountInput(initial ? toCents(initial.monto ?? 0) : 0);
  const form = useEntryForm(initial);
  const categories = useCategories();
  const { accounts } = useActiveAccounts();
  const [error, setError] = useState<string | null>(null);

  const list = form.type === 'income' ? categories.income : categories.expense;
  const created = useCreatedCategory();
  const gate = useOpenOnce();
  const { setCategoryId } = form;

  useEffect(() => forgetCreatedCategory, []);

  useEffect(() => {
    if (created == null || !list.some((category) => category.id === created)) return;
    setCategoryId(created);
    forgetCreatedCategory();
  }, [created, list, setCategoryId]);

  const createCategory = () =>
    gate.open({ pathname: '/nueva-categoria', params: { kind: form.type === 'income' ? 'income' : 'expense', pick: '1' } }, 'nueva-categoria');
  const nameOf = (id: number | null) => accounts.find((account) => account.id === id)?.nombre;
  const details = {
    type: form.type,
    amount: amount.amount,
    category: list.find((category) => category.id === form.categoryId)?.nombre,
    account: nameOf(form.accountId),
    toAccount: nameOf(form.toAccountId),
  };
  const hint = error ?? entryHint(details);

  const submit = async () => {
    const invalid = entryError(details);
    if (invalid) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      setError(invalid);
      return;
    }
    setError(null);
    try {
      await onSubmit(form.build(amount.amount));
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onClose();
    } catch (cause) {
      setError(errorMessage(cause));
    }
  };

  const press = (key: Parameters<typeof amount.press>[0]) => {
    setError(null);
    amount.press(key);
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <Text variant="heading" accessibilityRole="header">
          {title}
        </Text>
        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          {onDelete ? <HeaderButton icon={icons.trash} label="Eliminar" onPress={onDelete} /> : null}
          <HeaderButton icon={icons.close} label="Cerrar" onPress={onClose} />
        </View>
      </View>

      <View style={styles.padded}>
        <Segmented options={types} value={form.type} onChange={form.changeType} accessibilityLabel="Tipo de movimiento" />
      </View>

      <View style={styles.amount}>
        <AmountDisplay amount={amount.amount} tone={form.type} />
        <Text variant="caption" color={error ? colors.danger : colors.muted} align="center" accessibilityLiveRegion="polite" style={styles.hint}>
          {hint}
        </Text>
      </View>

      {form.type === 'transfer' ? (
        <>
          <AccountPicker label="Desde" accounts={accounts} value={form.accountId} onChange={form.setAccountId} />
          <AccountPicker label="Hacia" accounts={accounts} value={form.toAccountId} onChange={form.setToAccountId} exclude={form.accountId} />
        </>
      ) : (
        <>
          <CategoryPicker categories={list} value={form.categoryId} onChange={form.setCategoryId} onCreate={createCategory} />
          <AccountPicker accounts={accounts} value={form.accountId} onChange={form.setAccountId} />
        </>
      )}

      <View style={[styles.padded, styles.extras]}>
        <DateChip value={form.date} onChange={form.setDate} />
        <TextInput
          value={form.description}
          onChangeText={form.setDescription}
          placeholder="Nota (opcional)"
          placeholderTextColor={colors.faint}
          accessibilityLabel="Nota"
          maxLength={80}
          style={styles.note}
        />
      </View>

      <View style={[styles.padded, styles.bottom]}>
        <Keypad onPress={press} />
        <Button label={saveLabels[form.type]} loading={busy} onPress={submit} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface, gap: spacing.md },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: spacing.xl,
    paddingRight: spacing.md,
    paddingTop: spacing.lg,
  },
  padded: { paddingHorizontal: spacing.xl },
  amount: { alignItems: 'center', gap: spacing.xs },
  hint: { minHeight: 18, paddingHorizontal: spacing.xl },
  extras: { flexDirection: 'row', gap: spacing.sm },
  note: {
    flex: 1,
    minWidth: 0,
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.ink,
  },
  bottom: { marginTop: 'auto', gap: spacing.md, paddingBottom: spacing.sm },
});
