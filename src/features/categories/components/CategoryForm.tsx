import * as Haptics from 'expo-haptics';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { Button, colors, Feedback, Field, HeaderButton, icons, spacing, Text } from '@/design';

const MAX_NAME = 30;

type Props = {
  title: string;
  submitLabel: string;
  initialName?: string;
  busy?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  onSubmit: (name: string) => Promise<unknown>;
  onClose: () => void;
};

export function CategoryForm({ title, submitLabel, initialName = '', busy, header, footer, onSubmit, onClose }: Props) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState<string | null>(null);
  const trimmed = name.trim();

  const save = async () => {
    setError(null);
    try {
      await onSubmit(trimmed);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onClose();
    } catch (cause) {
      setError(errorMessage(cause));
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <Text variant="heading" accessibilityRole="header">
          {title}
        </Text>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={onClose} />
      </View>
      {header}
      <Field label="Nombre" value={name} onChangeText={setName} placeholder="Mascotas, gimnasio, viajes" maxLength={MAX_NAME} returnKeyType="done" />
      {error ? <Feedback message={error} /> : null}
      <Button label={submitLabel} loading={busy} disabled={!trimmed} onPress={save} />
      {footer}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.surface, paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, gap: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
