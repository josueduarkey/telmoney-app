import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, colors, fonts, HeaderButton, Icon, icons, radii, spacing, Text } from '@/design';
import { BankMark, bankLogo, plain } from '@/features/accounts';

import { customAccount, mainAccounts, moreAccounts, type AccountChoice } from '../drafts';

const groups: AccountChoice['group'][] = ['Bancos', 'Billeteras', 'Cooperativas y financieras', 'Tus cuentas'];

type Props = {
  visible: boolean;
  picked: AccountChoice[];
  onToggle: (choice: AccountChoice) => void;
  onClose: () => void;
};

export function AccountSearchSheet({ visible, picked, onToggle, onClose }: Props) {
  const [query, setQuery] = useState('');
  const typed = picked.filter((choice) => choice.group === 'Tus cuentas' && choice.id !== 'cash');
  const all = [...mainAccounts.filter((choice) => choice.id !== 'cash'), ...moreAccounts, ...typed];
  const wanted = plain(query);
  const hits = all.filter((choice) => !wanted || plain(choice.name).includes(wanted));
  const canAdd = wanted.length >= 2 && hits.length === 0;
  const count = picked.length;

  const close = () => {
    setQuery('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={close}>
      <SafeAreaView edges={['bottom']} style={styles.safe}>
        <View style={styles.header}>
          <Text variant="heading" accessibilityRole="header">
            Busca tu cuenta
          </Text>
          <HeaderButton icon={icons.close} label="Cerrar" onPress={close} />
        </View>
        <View style={styles.top}>
          <Text variant="callout" color={colors.muted}>
            Bancos, billeteras y cooperativas. Elige todas las que uses.
          </Text>
          <View style={styles.search}>
            <Icon name={icons.search} size={18} color={colors.muted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Busca por nombre"
              placeholderTextColor={colors.faint}
              accessibilityLabel="Buscar banco o billetera"
              autoCorrect={false}
              style={styles.input}
            />
          </View>
        </View>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.body}>
          {groups.map((group) => {
            const items = hits.filter((choice) => choice.group === group);
            if (!items.length) return null;
            return (
              <View key={group} style={{ gap: spacing.sm }}>
                <Text variant="overline" color={colors.muted}>
                  {group.toUpperCase()}
                </Text>
                <View style={styles.list}>
                  {items.map((choice, index) => {
                    const on = picked.some((item) => item.id === choice.id);
                    return (
                      <Pressable
                        key={choice.id}
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked: on }}
                        onPress={() => onToggle(choice)}
                        style={[styles.row, index > 0 && styles.rowLine]}
                      >
                        <View style={styles.mark}>
                          {bankLogo(choice.name) ? (
                            <BankMark account={{ nombre: choice.name, tipo: choice.kind }} height={18} maxWidth={40} />
                          ) : (
                            <Text variant="caption" style={{ fontFamily: fonts.semibold }}>
                              {initials(choice.name)}
                            </Text>
                          )}
                        </View>
                        <Text style={{ flex: 1 }}>{choice.name}</Text>
                        <View style={[styles.box, on && styles.boxOn]}>{on ? <Icon name={icons.check} size={14} color={colors.surface} /> : null}</View>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            );
          })}
          {hits.length === 0 ? (
            <Text variant="callout" color={colors.muted}>
              No encontramos «{query.trim()}» en la lista.
            </Text>
          ) : null}
          {canAdd ? (
            <Button
              label={`Agregar «${query.trim()}» como cuenta`}
              icon={icons.plus}
              variant="tonal"
              onPress={() => {
                onToggle(customAccount(query));
                setQuery('');
              }}
            />
          ) : null}
        </ScrollView>
        <View style={styles.actions}>
          <Button label={count ? `Listo · ${count === 1 ? '1 cuenta elegida' : `${count} cuentas elegidas`}` : 'Listo'} onPress={close} />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const initials = (name: string) =>
  name
    .split(' ')
    .filter((word) => word && !/^(banco|de|del)$/i.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: spacing.xl, paddingRight: spacing.md, paddingTop: spacing.lg },
  top: { paddingHorizontal: spacing.xl, gap: spacing.md, paddingBottom: spacing.md },
  search: { height: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: 14, borderRadius: radii.md, backgroundColor: colors.surfaceAlt },
  input: { flex: 1, height: 48, fontFamily: fonts.regular, fontSize: 16, color: colors.ink },
  body: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl, gap: spacing.xl },
  list: { borderWidth: 1, borderColor: colors.line, borderRadius: radii.lg, overflow: 'hidden' },
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: 14 },
  rowLine: { borderTopWidth: 1, borderTopColor: colors.line },
  mark: { width: 44, height: 32, borderRadius: radii.sm, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: 'rgba(11,15,13,0.32)', alignItems: 'center', justifyContent: 'center' },
  boxOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  actions: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.sm },
});
