import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, View } from 'react-native';

import { Button, colors, Icon, icons, radii, spacing, Text } from '@/design';
import { parseISODate, shortDayLabel, toISODate } from '@/lib/dates';

type Props = {
  value: string | null;
  onChange: (value: string) => void;
  /** What the chip says while there is no date. */
  placeholder?: string;
  /** Movements cannot be in the future; due dates have no limit ahead. */
  minimum?: Date;
  maximum?: Date | null;
  /** How screen readers name the date, «Fecha» unless said. */
  name?: string;
};

export function DateChip({ value, onChange, placeholder = 'Elegir fecha', minimum, maximum = new Date(), name = 'Fecha' }: Props) {
  const start = () => (value ? parseISODate(value) : minimum ?? new Date());
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(start);
  const label = value ? shortDayLabel(value) : placeholder;
  const limits = { minimumDate: minimum, maximumDate: maximum ?? undefined };

  const pick = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: start(),
        mode: 'date',
        ...limits,
        onChange: (event, date) => {
          if (event.type === 'set' && date) onChange(toISODate(date));
        },
      });
      return;
    }
    setDraft(start());
    setOpen(true);
  };

  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel={`${name}: ${label}. Cambiar`} onPress={pick} style={styles.chip}>
        <Icon name={icons.calendar} size={18} color={colors.muted} />
        <Text numberOfLines={1} color={value ? colors.ink : colors.muted}>
          {label}
        </Text>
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
              {...limits}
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
