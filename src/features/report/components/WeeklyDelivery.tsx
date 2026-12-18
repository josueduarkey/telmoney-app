import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { Button, colors, Feedback, radii, spacing, Text, Toggle } from '@/design';
import { useUpdateProfile, type WeeklyReportSettings } from '@/features/session';

import { useSendTestReport } from '../hooks';
import { arrivalLabel } from '../schedule';

/** `connected` is false while the profile has no WhatsApp: the choice is saved and starts once it connects. */
type Props = { settings: WeeklyReportSettings; connected: boolean; onSaved: () => void };

export function WeeklyDelivery({ settings, connected, onSaved }: Props) {
  const update = useUpdateProfile();
  const test = useSendTestReport();
  const [active, setActive] = useState(settings.whatsapp);
  const [error, setError] = useState<string | null>(null);

  const attempt = async (action: () => Promise<unknown>) => {
    setError(null);
    try {
      await action();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      return true;
    } catch (cause) {
      setError(errorMessage(cause));
      return false;
    }
  };

  const save = async () => {
    if (await attempt(() => update.run({ reporte_semanal: { whatsapp: active } }))) onSaved();
  };

  return (
    <View style={{ gap: 14 }}>
      <View style={styles.row}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text>Por WhatsApp</Text>
          <Text variant="caption" color={colors.muted}>
            {!connected ? 'Conecta tu WhatsApp en Perfil para recibirlo' : active ? arrivalLabel(settings) : 'No te lo mandamos'}
          </Text>
        </View>
        <Toggle value={active} onValueChange={setActive} />
      </View>
      {error ? <Feedback message={error} /> : null}
      {test.isSuccess && !error ? (
        <Text variant="callout" color={colors.brandDark} accessibilityLiveRegion="polite">
          Listo, revisa tu WhatsApp.
        </Text>
      ) : null}
      <View style={styles.actions}>
        {connected ? (
          <Button label="Enviar prueba" variant="tonal" loading={test.isPending} onPress={() => attempt(() => test.run(null))} style={{ flex: 1 }} />
        ) : null}
        <Button label="Guardar" loading={update.isPending} disabled={active === settings.whatsapp} onPress={save} style={{ flex: 1 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 64,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.lg,
  },
  actions: { flexDirection: 'row', gap: spacing.sm },
});
