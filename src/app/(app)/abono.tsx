import { router, useLocalSearchParams } from 'expo-router';
import { Alert } from 'react-native';

import { isApiError } from '@/core/api/errors';
import { usePayDebt } from '@/features/debts';
import { AmountSheet } from '@/features/entry';
import { useContributeToGoal } from '@/features/goals';
import { formatMoney } from '@/lib/money';

type Params = { kind: 'meta' | 'deuda'; id: string; title: string; subtitle?: string };

const confirmOverGoal = (amount: number) =>
  new Promise<boolean>((resolve) =>
    Alert.alert('Es más de lo que falta', `¿Abonar ${formatMoney(amount)} de todos modos?`, [
      { text: 'Cancelar', style: 'cancel', onPress: () => resolve(false) },
      { text: 'Abonar', onPress: () => resolve(true) },
    ]),
  );

export default function ContributionSheet() {
  const { kind, id, title, subtitle } = useLocalSearchParams<Params>();
  const goal = useContributeToGoal();
  const debt = usePayDebt();
  const mutation = kind === 'meta' ? goal : debt;

  /** The server answers 409 when the amount goes past the goal, until it is confirmed. */
  const contribute = async (amount: number) => {
    try {
      await goal.run({ id: Number(id), amount });
    } catch (error) {
      if (!isApiError(error) || error.status !== 409 || !(await confirmOverGoal(amount))) throw error;
      await goal.run({ id: Number(id), amount, overGoal: true });
    }
  };

  return (
    <AmountSheet
      title={title}
      subtitle={subtitle}
      submitLabel={kind === 'meta' ? 'Abonar a la meta' : 'Registrar abono'}
      busy={mutation.isPending}
      onSubmit={kind === 'meta' ? contribute : (amount) => debt.run({ id: Number(id), amount })}
      onClose={() => router.back()}
    />
  );
}
