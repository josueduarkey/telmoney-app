import { View } from 'react-native';

import { colors, Money } from '@/design';

export function AmountDisplay({ amount, tone }: { amount: number; tone: 'expense' | 'income' | 'transfer' }) {
  const color = amount === 0 ? colors.faint : tone === 'income' ? colors.brandDark : tone === 'transfer' ? colors.transfer : colors.ink;
  return (
    <View accessibilityLiveRegion="polite" style={{ alignItems: 'center', paddingTop: 4 }}>
      <Money amount={amount} variant="hero" color={color} centsColor={amount === 0 ? colors.faint : color} />
    </View>
  );
}
