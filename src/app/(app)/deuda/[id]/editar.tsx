import { router, useLocalSearchParams } from 'expo-router';

import { errorMessage } from '@/core/api/errors';
import { SheetMessage } from '@/design';
import { debtChanges, DebtForm, useDebt, useUpdateDebt } from '@/features/debts';

export default function EditDebtSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const debts = useDebt(Number(id));
  const update = useUpdateDebt();
  const debt = debts.debt;
  const close = () => router.back();

  if (!debt) {
    return (
      <SheetMessage
        error={debts.error ? errorMessage(debts.error) : null}
        onRetry={debts.refetch}
        missing={debts.data ? 'No encontramos esa deuda' : undefined}
        onClose={close}
      />
    );
  }

  return (
    <DebtForm
      title="Editar deuda"
      submitLabel="Guardar"
      owedToMe={debt.direccion === 'me_deben'}
      initial={{ persona: debt.persona, monto: debt.monto, descripcion: debt.descripcion ?? '', vence: debt.vence?.slice(0, 10) ?? null }}
      busy={update.isPending}
      onSubmit={async (draft) => {
        const changes = debtChanges(debt, draft);
        if (changes) await update.run({ id: debt.id, changes });
      }}
      onClose={close}
    />
  );
}
