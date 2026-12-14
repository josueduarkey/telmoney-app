import { ScrollView } from 'react-native';

import { BankMark, bankLogo, isJustTheBank } from '@/features/accounts';
import type { Account } from '@/core/api/types';
import { Chip, colors, spacing } from '@/design';

type Props = { accounts: Account[]; value: number | null; onChange: (id: number) => void; exclude?: number | null };

export function AccountPicker({ accounts, value, onChange, exclude }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: spacing.xl }}>
      {accounts
        .filter((account) => account.id !== exclude)
        .map((account) => (
          <Chip
            key={account.id}
            label={bankLogo(account.nombre) && isJustTheBank(account.nombre) ? '' : account.nombre}
            accessibilityLabel={account.nombre}
            leading={<BankMark account={account} height={bankLogo(account.nombre) ? 20 : 16} maxWidth={96} color={account.id === value ? '#FFFFFF' : colors.ink} />}
            selected={account.id === value}
            onPress={() => onChange(account.id)}
          />
        ))}
    </ScrollView>
  );
}
