import { Image } from 'expo-image';

import type { Account } from '@/core/api/types';
import { colors, Icon } from '@/design';

import { bankLogo } from '../logos';
import { accountIcon } from '../presentation';

type Props = {
  account: Pick<Account, 'nombre' | 'tipo'>;
  height?: number;
  maxWidth?: number;
  color?: string;
};

export function BankMark({ account, height = 28, maxWidth = 120, color = colors.ink }: Props) {
  const logo = bankLogo(account.nombre);
  if (!logo) return <Icon name={accountIcon(account)} size={Math.min(height, 20)} color={color} />;
  const fitted = Math.min(height, maxWidth / logo.ratio);
  return <Image source={logo.source} tintColor={color} contentFit="contain" style={{ width: fitted * logo.ratio, height: fitted }} />;
}
