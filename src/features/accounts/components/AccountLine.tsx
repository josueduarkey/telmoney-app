import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import type { Account } from '@/core/api/types';
import { colors, ListRow, Money, radii } from '@/design';

import { accountKindLabel, shownBalance } from '../presentation';
import { BankMark } from './BankMark';

type Props = { account: Account; first?: boolean; hidden?: boolean; concealed?: boolean };

export function AccountLine({ account, first, hidden, concealed }: Props) {
  return (
    <ListRow
      first={first}
      chevron
      title={account.nombre}
      subtitle={concealed ? `${accountKindLabel(account)} · Oculta en Inicio` : accountKindLabel(account)}
      leading={
        <View style={styles.mark}>
          <BankMark account={account} height={MARK} maxWidth={MARK} />
        </View>
      }
      trailing={<Money amount={shownBalance(account)} variant="amount" hidden={hidden} />}
      onPress={() => router.push({ pathname: '/cuenta/[id]', params: { id: String(account.id) } })}
    />
  );
}

const BOX = 40;
const PAD = 5;
const MARK = BOX - PAD * 2 - 2;

const styles = StyleSheet.create({
  mark: {
    width: BOX,
    height: BOX,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: PAD,
  },
});
