import { router, useLocalSearchParams } from 'expo-router';

import { usePayDebt } from '@/features/debts';
import { AmountSheet } from '@/features/entry';
import { useContributeToGoal } from '@/features/goals';

type Params = { kind: 'meta' | 'deuda'; id: string; title: string; subtitle?: string };

export default function ContributionSheet() {
  const { kind, id, title, subtitle } = useLocalSearchParams<Params>();
  const goal = useContributeToGoal();
  const debt = usePayDebt();
  const mutation = kind === 'meta' ? goal : debt;

  return (
    <AmountSheet
      title={title}
      subtitle={subtitle}
      submitLabel={kind === 'meta' ? 'Abonar a la meta' : 'Registrar abono'}
      busy={mutation.isPending}
      onSubmit={(amount) => mutation.run({ id: Number(id), amount })}
      onClose={() => router.back()}
    />
  );
}
