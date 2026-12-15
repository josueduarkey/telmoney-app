import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import type { Account } from '@/core/api/types';
import { Bone, colors, Icon, icons, radii, SectionHeader, Skeleton, spacing, Text } from '@/design';
import { AccountCard } from '@/features/accounts';

/** Without `accounts` it shows two placeholder cards while they load. */
type Props = { accounts?: Account[]; hidden: boolean };

// Matches the size of an account card.
const CARD = { width: 168, height: 120 };

export function AccountsStrip({ accounts, hidden }: Props) {
  return (
    <View style={{ gap: spacing.md }}>
      <SectionHeader title="Mis cuentas" />
      <Text variant="caption" color={colors.muted} style={{ marginTop: -6 }}>
        Según lo que anotaste. Si tu banco dice otra cosa, ajusta el saldo en WhatsApp o aquí.
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.strip} style={styles.bleed}>
        {!accounts ? (
          <Skeleton style={styles.loading}>
            <Bone {...CARD} radius={radii.xl} />
            <Bone {...CARD} radius={radii.xl} />
          </Skeleton>
        ) : null}
        {accounts?.map((account) => (
          <AccountCard
            key={account.id}
            account={account}
            hidden={hidden}
            onPress={() => router.push({ pathname: '/cuenta/[id]', params: { id: String(account.id) } })}
          />
        ))}
        {accounts ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/nueva-cuenta')}
            style={({ pressed }) => [styles.add, pressed && { opacity: 0.7 }]}
          >
            <Icon name={icons.plus} size={20} color={colors.muted} />
            <Text variant="caption" color={colors.muted}>
              Agregar cuenta
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  bleed: { marginHorizontal: -spacing.xl },
  strip: { gap: 10, paddingHorizontal: spacing.xl },
  loading: { flexDirection: 'row', gap: 10 },
  add: {
    width: 120,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.lineStrong,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});
