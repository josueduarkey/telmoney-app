import { StyleSheet, TextInput, View } from 'react-native';

import { accountIcon } from '@/features/accounts';
import { colors, fonts, HeaderButton, Icon, icons, radii, spacing } from '@/design';

import type { AccountDraft } from '../drafts';

type Props = { draft: AccountDraft; onChange: (changes: Partial<AccountDraft>) => void; onRemove: () => void };

export function AccountDraftRow({ draft, onChange, onRemove }: Props) {
  return (
    <View style={styles.row}>
      <Icon name={accountIcon({ tipo: draft.kind, nombre: draft.name })} size={20} color={colors.inkSoft} />
      <TextInput
        value={draft.name}
        onChangeText={(name) => onChange({ name })}
        placeholder="Nombre"
        placeholderTextColor={colors.faint}
        accessibilityLabel="Nombre de la cuenta"
        style={[styles.input, { flex: 1 }]}
      />
      <TextInput
        value={draft.balance}
        onChangeText={(balance) => onChange({ balance })}
        placeholder={draft.kind === 'card' ? 'Debes' : 'Saldo'}
        placeholderTextColor={colors.faint}
        keyboardType="decimal-pad"
        accessibilityLabel={draft.kind === 'card' ? 'Lo que debes' : 'Saldo de hoy'}
        style={[styles.input, { width: 96, textAlign: 'right' }]}
      />
      <HeaderButton icon={icons.close} label="Quitar cuenta" onPress={onRemove} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  input: {
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.ink,
  },
});
