import { useState } from 'react';

import { Field } from '@/design';
import { AmountSheet, DueDateField } from '@/features/entry';
import { addDays } from '@/lib/dates';
import { toCents } from '@/lib/money';

import type { GoalDraft } from '../changes';

type Props = {
  title: string;
  submitLabel: string;
  initial?: GoalDraft;
  busy?: boolean;
  onSubmit: (draft: GoalDraft) => Promise<unknown>;
  onClose: () => void;
};

export function GoalForm({ title, submitLabel, initial, busy, onSubmit, onClose }: Props) {
  const [name, setName] = useState(initial?.nombre ?? '');
  const [date, setDate] = useState<string | null>(initial?.fecha ?? null);
  return (
    <AmountSheet
      title={title}
      subtitle="¿Cuánto quieres juntar?"
      submitLabel={submitLabel}
      canSubmit={name.trim().length > 0}
      initialCents={toCents(initial?.meta ?? 0)}
      busy={busy}
      onSubmit={(meta) => onSubmit({ nombre: name.trim(), meta, fecha: date })}
      onClose={onClose}
    >
      <Field label="Para qué ahorras" value={name} onChangeText={setName} placeholder="Moto, viaje, emergencias" maxLength={40} />
      <DueDateField label="Para cuándo" value={date} onChange={setDate} minimum={addDays(new Date(), 1)} />
    </AmountSheet>
  );
}
