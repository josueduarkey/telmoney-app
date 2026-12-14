import { useState } from 'react';
import { View } from 'react-native';

import { ApiError } from '@/core/api/errors';
import { Field, spacing } from '@/design';
import { useActiveAccounts } from '@/features/accounts';
import { useCategories } from '@/features/categories';
import { AccountPicker, AmountSheet, CategoryPicker } from '@/features/entry';

export type SubscriptionDraft = {
  nombre: string;
  monto: number;
  dia: number;
  cuenta_id: number | null;
  categoria_id: number | null;
};

type Props = {
  title: string;
  submitLabel: string;
  namePlaceholder?: string;
  initial?: { name: string; cents: number; day: string; accountId: number | null; categoryId: number | null };
  busy?: boolean;
  onSubmit: (draft: SubscriptionDraft) => Promise<unknown>;
  onClose: () => void;
};

export function SubscriptionForm({ title, submitLabel, namePlaceholder = 'Netflix, internet, gimnasio', initial, busy, onSubmit, onClose }: Props) {
  const { accounts } = useActiveAccounts();
  const categories = useCategories();
  const [name, setName] = useState(initial?.name ?? '');
  const [day, setDay] = useState(initial?.day ?? '');
  const [accountId, setAccountId] = useState<number | null>(initial?.accountId ?? null);
  const [categoryId, setCategoryId] = useState<number | null>(initial?.categoryId ?? null);

  return (
    <AmountSheet
      title={title}
      submitLabel={submitLabel}
      canSubmit={name.trim().length > 0}
      initialCents={initial?.cents ?? 0}
      busy={busy}
      onClose={onClose}
      onSubmit={async (monto) => {
        const dia = Number(day);
        if (!Number.isInteger(dia) || dia < 1 || dia > 31) throw new ApiError(422, 'El día tiene que ser del 1 al 31.');
        await onSubmit({ nombre: name.trim(), monto, dia, cuenta_id: accountId, categoria_id: categoryId });
      }}
    >
      <Field label="Nombre" value={name} onChangeText={setName} placeholder={namePlaceholder} maxLength={40} autoFocus />
      <Field label="Día del mes" value={day} onChangeText={setDay} placeholder="15" keyboardType="number-pad" maxLength={2} />
      {accounts.length ? (
        <View style={{ marginHorizontal: -spacing.xl }}>
          <AccountPicker label="Con" accounts={accounts} value={accountId} onChange={(id) => setAccountId((current) => (current === id ? null : id))} />
        </View>
      ) : null}
      {categories.expense.length ? (
        <View style={{ marginHorizontal: -spacing.xl }}>
          <CategoryPicker
            categories={categories.expense}
            value={categoryId}
            onChange={(id) => setCategoryId((current) => (current === id ? null : id))}
          />
        </View>
      ) : null}
    </AmountSheet>
  );
}
