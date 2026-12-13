import { useState } from 'react';

import { useCreateAccount } from '@/features/accounts';
import { useCreateIncome } from '@/features/budget';

import { toNewAccount, toNewIncome, type AccountDraft, type AccountKind, type IncomeDraft } from './drafts';

let nextId = 0;

export function useOnboarding() {
  const [accounts, setAccounts] = useState<AccountDraft[]>([]);
  const [income, setIncome] = useState<IncomeDraft>({ name: 'Salario', amount: '', frequency: 'quincenal' });
  const createAccount = useCreateAccount();
  const createIncome = useCreateIncome();
  const [saving, setSaving] = useState(false);

  const addAccount = (kind: AccountKind, name: string) =>
    setAccounts((list) => [...list, { id: String(nextId++), kind, name, balance: '' }]);

  const updateAccount = (id: string, changes: Partial<AccountDraft>) =>
    setAccounts((list) => list.map((draft) => (draft.id === id ? { ...draft, ...changes } : draft)));

  const removeAccount = (id: string) => setAccounts((list) => list.filter((draft) => draft.id !== id));

  const save = async () => {
    setSaving(true);
    try {
      for (const draft of accounts) {
        const body = toNewAccount(draft);
        if (body) await createAccount.run(body);
      }
      const incomeBody = toNewIncome(income);
      if (incomeBody) await createIncome.run(incomeBody);
    } finally {
      setSaving(false);
    }
  };

  return { accounts, addAccount, updateAccount, removeAccount, income, setIncome, save, saving };
}
