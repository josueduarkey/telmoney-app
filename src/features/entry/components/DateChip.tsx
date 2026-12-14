import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, View } from 'react-native';

import { Button, colors, Icon, icons, radii, spacing, Text } from '@/design';
import { parseISODate, shortDayLabel, toISODate } from '@/lib/dates';

type Props = { value: string; onChange: (value: string) => void };

export function DateChip({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(() => parseISODate(value));
  const today = new Date();

  const pick = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: parseISODate(value),
        mode: 'date',
        maximumDate: today,
        onChange: (event, date) => {
          if (event.type === 'set' && date) onChange(toISODate(date));
        },
      });
      return;
    }
    setDraft(parseISODate(value));
    setOpen(true);
  };

  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel={`Fecha: ${shortDayLabel(value)}. Cambiar`} onPress={pick} style={styles.chip}>
        <Icon name={icons.calendar} size={18} color={colors.muted} />
        <Text numberOfLines={1}>{shortDayLabel(value)}</Text>
      </Pressable>
      {Platform.OS === 'ios' ? (
        <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
          <Pressable accessibilityLabel="Cerrar" style={styles.scrim} onPress={() => setOpen(false)} />
          <View style={styles.card}>
            <DateTimePicker
              value={draft}
              mode="date"
              display="inline"
              locale="es-SV"
              maximumDate={today}
              accentColor={colors.ink}
              onChange={(_, date) => date && setDraft(date)}
            />
            <Button
              label="Listo"
              onPress={() => {
                onChange(toISODate(draft));
                setOpen(false);
              }}
            />
          </View>
        </Modal>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  chip: {
    flex: 1,
    height: 44,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surfaceAlt,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  scrim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: colors.overlay },
  card: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    top: '20%',
    padding: spacing.lg,
    gap: spacing.md,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
  },
});
