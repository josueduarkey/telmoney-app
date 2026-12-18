import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { Button, Chip, colors, Feedback, HeaderButton, icons, SheetMessage, spacing, Text, Toggle } from '@/design';
import {
  alertDayLabel,
  alertDayOptions,
  MAX_ALERT_DAYS,
  toggleAlertDay,
  useHasWhatsApp,
  useProfileSettings,
  useUpdateProfile,
  type PaymentAlerts,
} from '@/features/session';

export default function PaymentAlertsSheet() {
  const settings = useProfileSettings();
  if (!settings.data) {
    return <SheetMessage error={settings.error ? errorMessage(settings.error) : null} onRetry={settings.refetch} onClose={() => router.back()} />;
  }
  return <AlertsForm initial={settings.data.avisos_pagos} />;
}

function AlertsForm({ initial }: { initial: PaymentAlerts }) {
  const update = useUpdateProfile();
  const whatsapp = useHasWhatsApp();
  const [active, setActive] = useState(initial.activo);
  const [days, setDays] = useState(initial.dias);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    setError(null);
    try {
      await update.run({ avisos_pagos: { activo: active, dias: days } });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch (cause) {
      setError(errorMessage(cause));
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.row}>
        <Text variant="heading" accessibilityRole="header">
          Avisos de cobros
        </Text>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={() => router.back()} />
      </View>
      <View style={styles.row}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="bodyStrong">Avisarme antes de cada cobro</Text>
          <Text variant="caption" color={colors.muted}>
            {whatsapp ? 'Te escribimos por WhatsApp.' : 'Llegan por WhatsApp. Conéctalo en Perfil para recibirlos.'}
          </Text>
        </View>
        <Toggle value={active} onValueChange={setActive} />
      </View>
      {active ? (
        <View style={{ gap: spacing.md }}>
          <Text variant="caption" color={colors.muted}>
            ¿Cuándo? Elige hasta {MAX_ALERT_DAYS}.
          </Text>
          <View style={styles.chips}>
            {alertDayOptions.map((day) => (
              <Chip key={day} label={alertDayLabel(day)} selected={days.includes(day)} onPress={() => setDays((current) => toggleAlertDay(current, day))} />
            ))}
          </View>
        </View>
      ) : null}
      {error ? <Feedback message={error} /> : null}
      <Button label="Guardar" loading={update.isPending} onPress={save} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.surface, paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, gap: spacing.xl },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
