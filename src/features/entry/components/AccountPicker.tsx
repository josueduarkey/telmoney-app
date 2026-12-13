import { ScrollView } from 'react-native';

import { accountIcon } from '@/features/accounts';
import type { Account } from '@/core/api/types';
import { Chip, spacing } from '@/design';

type Props = { accounts: Account[]; value: number | null; onChange: (id: number) => void; exclude?: number | null };

export function AccountPicker({ accounts, value, onChange, exclude }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: spacing.xl }}>
      {accounts
        .filter((account) => account.id !== exclude)
        .map((account) => (
          <Chip
            key={account.id}
            label={account.nombre}
            icon={accountIcon(account)}
            selected={account.id === value}
            onPress={() => onChange(account.id)}
          />
        ))}
    </ScrollView>
  );
}
