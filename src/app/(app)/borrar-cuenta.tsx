import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, colors, Feedback, Field, HeaderButton, icons, spacing, Text } from '@/design';
import { useDeleteAccount } from '@/features/auth';
import { daysRemaining, useMe } from '@/features/session';

const CODE_LENGTH = 6;

export default function DeleteAccountSheet() {
  const me = useMe();
  const account = useDeleteAccount();
  const [code, setCode] = useState('');
  const paidDays = me.data?.vinculado ? (daysRemaining(me.data.plan.pagado_hasta) ?? 0) : 0;

  const erase = async () => {
    if (await account.erase()) Alert.alert('Tu cuenta se borró', 'Gracias por usar Telmoney.');
  };

  const confirm = async () => {
    if (!(await account.verify(code))) return;
    Alert.alert('¿Borrar tu cuenta para siempre?', 'No se puede deshacer.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Borrar', style: 'destructive', onPress: erase },
    ]);
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <Text variant="heading" accessibilityRole="header">
          Borrar cuenta
        </Text>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={() => router.back()} />
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.body}>
        {account.step === 'explain' ? (
          <>
            <Block title="Se borra">
              Tus movimientos, cuentas, metas, deudas, límites, pagos fijos e ingresos, y tus chats con el bot. También lo que anotaste por WhatsApp.
            </Block>
            <Block title="Se conserva, sin tu nombre ni tu número">
              Los pagos que hiciste, porque la ley pide guardarlos, y una huella cifrada de tu número para no repetir la prueba gratis.
            </Block>
            {paidDays > 0 ? <Feedback message={`Te ${paidDays === 1 ? 'queda 1 día pagado' : `quedan ${paidDays} días pagados`} de tu plan. Se ${paidDays === 1 ? 'pierde' : 'pierden'} al borrar la cuenta.`} /> : null}
            <Text variant="callout" color={colors.muted}>
              No se puede deshacer. Primero te mandamos un código a tu correo para confirmar que eres tú.
            </Text>
            {account.error ? <Feedback message={account.error} /> : null}
            <Button label="Enviar código" icon={icons.mail} loading={account.busy} onPress={account.sendCode} />
          </>
        ) : (
          <>
            <Text variant="callout" color={colors.muted}>
              Te mandamos un código de {CODE_LENGTH} dígitos a {account.sentTo}.
            </Text>
            <Field
              label="Código"
              value={code}
              onChangeText={setCode}
              editable={!account.verified}
              placeholder="123456"
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              autoComplete="one-time-code"
              maxLength={CODE_LENGTH}
              autoFocus
            />
            {account.error ? <Feedback message={account.error} /> : null}
            <Button label="Borrar mi cuenta" variant="danger" loading={account.busy} disabled={code.length < CODE_LENGTH} onPress={confirm} />
            <Button
              label="Enviar otro código"
              variant="ghost"
              disabled={account.busy}
              onPress={() => {
                setCode('');
                account.sendCode();
              }}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Block({ title, children }: { title: string; children: string }) {
  return (
    <View style={{ gap: spacing.xs }}>
      <Text variant="bodyStrong">{title}</Text>
      <Text variant="callout" color={colors.inkSoft}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: spacing.xl, paddingRight: spacing.md, paddingTop: spacing.lg },
  body: { padding: spacing.xl, gap: spacing.lg },
});
