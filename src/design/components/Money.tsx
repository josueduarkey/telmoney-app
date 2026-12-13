import { View } from 'react-native';

import { splitMoney } from '@/lib/money';

import { colors, typography, type TypographyVariant } from '../tokens';
import { Text } from './Text';

type Props = {
  amount: number;
  variant?: TypographyVariant;
  color?: string;
  centsColor?: string;
  sign?: '' | '+' | '−';
  hidden?: boolean;
};

export function Money({ amount, variant = 'hero', color = colors.ink, centsColor = colors.faint, sign = '', hidden }: Props) {
  const { whole, cents } = splitMoney(amount);
  const label = hidden ? 'Saldo oculto' : `${sign}$${whole}.${cents}`;
  return (
    <View accessible accessibilityLabel={label} style={{ flexDirection: 'row', alignItems: 'baseline' }}>
      <Text variant={variant} color={color} tabular>
        {hidden ? '$•••' : `${sign}$${whole}`}
      </Text>
      <Text variant={variant} color={centsColor} tabular style={{ fontSize: typography[variant].fontSize }}>
        {hidden ? '.••' : `.${cents}`}
      </Text>
    </View>
  );
}
