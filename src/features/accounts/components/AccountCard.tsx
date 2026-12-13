import { Pressable, StyleSheet, View } from 'react-native';

import type { Account } from '@/core/api/types';
import { colors, Icon, Money, radii, spacing, Text } from '@/design';

import { accountIcon, isCreditCard } from '../presentation';

type Props = { account: Account; hidden?: boolean; onPress?: () => void };

export function AccountCard({ account, hidden, onPress }: Props) {
  const credit = isCreditCard(account);
  const amount = credit ? account.deuda ?? 0 : account.saldo ?? 0;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${account.nombre}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <View style={styles.head}>
        <View style={styles.badge}>
          <Icon name={accountIcon(account)} size={16} color={colors.inkSoft} />
        </View>
        <Text variant="caption" numberOfLines={1} style={{ flex: 1 }}>
          {account.nombre}
        </Text>
      </View>
      <Text variant="overline" color={colors.muted}>
        {credit ? 'DEBES' : 'DEBERÍAS TENER'}
      </Text>
      <Money amount={amount} variant="heading" hidden={hidden} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 168,
    padding: spacing.lg,
    gap: spacing.sm,
    borderRadius: radii.xl,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xs },
  badge: {
    width: 28,
    height: 28,
    borderRadius: radii.sm - 2,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
