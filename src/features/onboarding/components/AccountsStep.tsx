import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { colors, fonts, Icon, icons, radii, spacing, Text } from '@/design';
import { BankMark, bankLogo } from '@/features/accounts';
import { formatMoney, parseAmount } from '@/lib/money';

import { mainAccounts } from '../drafts';
import type { Onboarding } from '../hooks';
import { AccountSearchSheet } from './AccountSearchSheet';
import { StepIntro } from './StepIntro';

export function AccountsStep({ flow }: { flow: Onboarding }) {
  const [searching, setSearching] = useState(false);
  const [withBalances, setWithBalances] = useState(false);
  const isPicked = (id: string) => flow.picked.some((choice) => choice.id === id);
  const extras = flow.picked.filter((choice) => !mainAccounts.some((main) => main.id === choice.id));
  const total = flow.picked.reduce((sum, choice) => sum + (parseAmount(flow.balances[choice.id] ?? '') ?? 0), 0);

  return (
    <>
      <StepIntro title="¿Qué cuentas usas?" subtitle="Toca las que quieras ver juntas en Inicio." />
      <View style={styles.grid}>
        {mainAccounts.map((choice) => {
          const on = isPicked(choice.id);
          return (
            <Pressable
              key={choice.id}
              accessibilityRole="checkbox"
              accessibilityLabel={choice.name}
              accessibilityState={{ checked: on }}
              onPress={() => flow.toggleAccount(choice)}
              style={({ pressed }) => [styles.tile, on && styles.tileOn, pressed && { opacity: 0.8 }]}
            >
              {bankLogo(choice.name) ? (
                <BankMark account={{ nombre: choice.name, tipo: choice.kind }} height={24} maxWidth={110} />
              ) : (
                <Text variant="bodyStrong">{choice.name}</Text>
              )}
              {on ? (
                <View style={styles.badge}>
                  <Icon name={icons.check} size={12} color={colors.surface} />
                </View>
              ) : null}
            </Pressable>
          );
        })}
        {extras.map((choice) => (
          <Pressable
            key={choice.id}
            accessibilityRole="button"
            accessibilityLabel={`Quitar ${choice.name}`}
            onPress={() => flow.toggleAccount(choice)}
            style={[styles.tile, styles.tileOn]}
          >
            <Text variant="bodyStrong" numberOfLines={2} align="center">
              {choice.name}
            </Text>
            <View style={styles.badge}>
              <Icon name={icons.close} size={12} color={colors.surface} />
            </View>
          </Pressable>
        ))}
      </View>
      <Pressable accessibilityRole="button" onPress={() => setSearching(true)} style={({ pressed }) => [styles.more, pressed && { opacity: 0.8 }]}>
        <Icon name={icons.search} size={20} color={colors.ink} />
        <View style={{ flex: 1 }}>
          <Text variant="bodyStrong">Otra cuenta</Text>
          <Text variant="caption" color={colors.muted}>
            Busca entre más bancos y billeteras
          </Text>
        </View>
        <Icon name={icons.chevron} size={18} color={colors.muted} />
      </Pressable>

      {flow.picked.length ? (
        <View style={styles.balances}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: withBalances }} onPress={() => setWithBalances((open) => !open)} style={styles.balanceHead}>
            <View style={{ flex: 1 }}>
              <Text variant="bodyStrong">{withBalances ? 'Saldos de hoy' : 'Agregar saldos ahora'}</Text>
              <Text variant="caption" color={colors.muted}>
                Opcional. Lo puedes hacer después desde Inicio.
              </Text>
            </View>
            <Icon name={icons.chevron} size={18} color={colors.muted} style={{ transform: [{ rotate: withBalances ? '-90deg' : '90deg' }] }} />
          </Pressable>
          {withBalances
            ? flow.picked.map((choice) => (
                <View key={choice.id} style={styles.balanceRow}>
                  <Text style={{ flex: 1 }} numberOfLines={1}>
                    {choice.name}
                  </Text>
                  <Text color={colors.muted}>$</Text>
                  <TextInput
                    value={flow.balances[choice.id] ?? ''}
                    onChangeText={(value) => flow.setBalance(choice.id, value)}
                    keyboardType="decimal-pad"
                    placeholder="0.00"
                    placeholderTextColor={colors.faint}
                    accessibilityLabel={`Saldo de ${choice.name}`}
                    style={styles.balanceInput}
                  />
                </View>
              ))
            : null}
          {withBalances && total > 0 ? (
            <Text variant="caption" color={colors.brandDark}>
              Total en tus cuentas: {formatMoney(total)}.
            </Text>
          ) : null}
        </View>
      ) : null}

      <View style={styles.note}>
        <Icon name={icons.lock} size={16} color={colors.muted} />
        <Text variant="caption" color={colors.muted} style={{ flex: 1 }}>
          No nos conectamos a tu banco ni pedimos claves.
        </Text>
      </View>

      <AccountSearchSheet visible={searching} picked={flow.picked} onToggle={flow.toggleAccount} onClose={() => setSearching(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: {
    flexBasis: '45%',
    flexGrow: 1,
    height: 64,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
  },
  tileOn: { borderWidth: 2, borderColor: colors.ink },
  badge: { position: 'absolute', top: 6, right: 6, width: 20, height: 20, borderRadius: 10, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  more: { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radii.lg, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.lineStrong },
  balances: { gap: spacing.md, padding: spacing.lg, borderRadius: radii.lg, backgroundColor: colors.surfaceAlt },
  balanceHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 44 },
  balanceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  balanceInput: {
    width: 120,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.md,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.ink,
    textAlign: 'right',
  },
  note: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
