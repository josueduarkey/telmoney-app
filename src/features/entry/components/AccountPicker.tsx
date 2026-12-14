import type { Account } from '@/core/api/types';
import { Chip } from '@/design';
import { BankMark, bankLogo, isJustTheBank } from '@/features/accounts';

import { PickerRow, useRevealSelected } from './PickerRow';

type Props = {
  accounts: Account[];
  value: number | null;
  onChange: (id: number) => void;
  exclude?: number | null;
  label?: string;
};

export function AccountPicker({ accounts, value, onChange, exclude, label }: Props) {
  const { scrollRef, reveal } = useRevealSelected();
  return (
    <PickerRow label={label} scrollRef={scrollRef}>
      {accounts
        .filter((account) => account.id !== exclude)
        .map((account) => (
          <Chip
            key={account.id}
            outline
            label={bankLogo(account.nombre) && isJustTheBank(account.nombre) ? '' : account.nombre}
            accessibilityLabel={account.nombre}
            leading={<BankMark account={account} height={bankLogo(account.nombre) ? 20 : 16} maxWidth={96} />}
            selected={account.id === value}
            onLayout={account.id === value ? reveal : undefined}
            onPress={() => onChange(account.id)}
          />
        ))}
    </PickerRow>
  );
}
