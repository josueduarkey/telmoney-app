import { View } from 'react-native';

import { colors, Money } from '@/design';

export function AmountDisplay({ amount, tone }: { amount: number; tone: 'expense' | 'income' | 'transfer' }) {
  const color = amount === 0 ? colors.faint : tone === 'income' ? colors.brandDark : colors.ink;
  return (
    <View accessibilityLiveRegion="polite" style={{ alignItems: 'center', paddingVertical: 8 }}>
      <Money amount={amount} variant="hero" color={color} centsColor={amount === 0 ? colors.faint : color} />
    </View>
  );
}
