import { useState, type ReactNode } from 'react';

import { Field } from '@/design';
import { AmountSheet, DueDateField } from '@/features/entry';
import { toCents } from '@/lib/money';

import type { DebtDraft } from '../changes';

type Props = {
  title: string;
  submitLabel: string;
  owedToMe: boolean;
  initial?: DebtDraft;
  busy?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  onSubmit: (draft: DebtDraft) => Promise<unknown>;
  onClose: () => void;
};

export function DebtForm({ title, submitLabel, owedToMe, initial, busy, header, footer, onSubmit, onClose }: Props) {
  const [person, setPerson] = useState(initial?.persona ?? '');
  const [note, setNote] = useState(initial?.descripcion ?? '');
  const [due, setDue] = useState<string | null>(initial?.vence ?? null);
  return (
    <AmountSheet
      title={title}
      submitLabel={submitLabel}
      canSubmit={person.trim().length > 0}
      initialCents={toCents(initial?.monto ?? 0)}
      busy={busy}
      onSubmit={(monto) => onSubmit({ persona: person.trim(), monto, descripcion: note.trim(), vence: due })}
      onClose={onClose}
    >
      {header}
      <Field label={owedToMe ? '¿Quién te debe?' : '¿A quién le debes?'} value={person} onChangeText={setPerson} placeholder="Nombre" maxLength={40} />
      <Field label="Nota (opcional)" value={note} onChangeText={setNote} placeholder="Almuerzo del viernes" maxLength={60} />
      {initial ? <DueDateField label="Para cuándo" value={due} onChange={setDue} minimum={new Date()} /> : null}
      {footer}
    </AmountSheet>
  );
}
