import { useRef, useState } from 'react';

import { useCreateAccount } from '@/features/accounts';
import { useCreateIncome } from '@/features/budget';
import { useDailyNumberModule, useMe, useSimulatorModule, useUpdateProfile } from '@/features/session';

import { toNewAccount, toNewIncome, type AccountChoice, type Goal, type PayPlan } from './drafts';

export type EntryMode = 'whatsapp' | 'app';

export function useOnboarding() {
  const me = useMe();
  const savedName = (me.data?.vinculado ? me.data.usuario.nombre : null) ?? '';
  const [name, setName] = useState(savedName);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [picked, setPicked] = useState<AccountChoice[]>([]);
  const [balances, setBalances] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<EntryMode>('app');
  const [pay, setPay] = useState<PayPlan>('quincenal');
  const [income, setIncome] = useState('');
  const [dailyNumber, setDailyNumber] = useState(false);
  const [saving, setSaving] = useState(false);
  // Saved pieces are not sent again when a retry follows an error halfway.
  const done = useRef(new Set<string>());

  const updateProfile = useUpdateProfile();
  const createAccount = useCreateAccount();
  const createIncome = useCreateIncome();
  const [, setDailyModule] = useDailyNumberModule();
  const [, setSimulator] = useSimulatorModule();

  const toggleGoal = (goal: Goal) => setGoals((list) => (list.includes(goal) ? list.filter((item) => item !== goal) : [...list, goal]));

  const toggleAccount = (choice: AccountChoice) =>
    setPicked((list) => (list.some((item) => item.id === choice.id) ? list.filter((item) => item.id !== choice.id) : [...list, choice]));

  const setBalance = (id: string, value: string) => setBalances((all) => ({ ...all, [id]: value }));

  /** `skipPay` is for «Saltar» on the last step: nothing about the salary is saved. */
  const save = async ({ skipPay = false } = {}) => {
    setSaving(true);
    try {
      const trimmed = name.trim();
      if (trimmed && trimmed !== savedName && !done.current.has('name')) {
        await updateProfile.run({ nombre: trimmed });
        done.current.add('name');
      }
      for (const choice of picked) {
        if (done.current.has(choice.id)) continue;
        await createAccount.run(toNewAccount(choice, balances[choice.id] ?? ''));
        done.current.add(choice.id);
      }
      const incomeBody = skipPay ? null : toNewIncome(pay, income);
      if (incomeBody && !done.current.has('income')) {
        await createIncome.run(incomeBody);
        done.current.add('income');
      }
      if (!skipPay) setDailyModule(dailyNumber);
      if (goals.includes('ahorro')) setSimulator(true);
    } finally {
      setSaving(false);
    }
  };

  return {
    name,
    setName,
    goals,
    toggleGoal,
    picked,
    toggleAccount,
    balances,
    setBalance,
    mode,
    setMode,
    pay,
    setPay,
    income,
    setIncome,
    dailyNumber,
    setDailyNumber,
    save,
    saving,
  };
}

export type Onboarding = ReturnType<typeof useOnboarding>;
