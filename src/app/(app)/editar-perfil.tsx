import { useUser } from '@clerk/expo';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { Button, colors, Feedback, Field, HeaderButton, icons, ListGroup, ListRow, spacing, Text } from '@/design';
import { useMe, useUpdateProfile } from '@/features/session';
import { formatPhone } from '@/lib/phone';

export default function EditProfileSheet() {
  const me = useMe();
  const { user } = useUser();
  const update = useUpdateProfile();
  const profile = me.data?.vinculado ? me.data.usuario : null;
  const [name, setName] = useState(profile?.nombre ?? '');
  const [error, setError] = useState<string | null>(null);
  const trimmed = name.trim();
  const email = user?.primaryEmailAddress?.emailAddress;

  const save = async () => {
    setError(null);
    try {
      if (trimmed !== profile?.nombre) await update.run({ nombre: trimmed });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch (cause) {
      setError(errorMessage(cause));
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <Text variant="heading" accessibilityRole="header">
          Editar perfil
        </Text>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={() => router.back()} />
      </View>
      <Field
        label="Nombre"
        value={name}
        onChangeText={setName}
        placeholder="Como quieres que te digamos"
        maxLength={40}
        autoComplete="name"
        textContentType="name"
        returnKeyType="done"
      />
      <ListGroup>
        {email ? <ListRow first title="Correo" trailing={<Value text={email} />} /> : null}
        {profile?.whatsapp ? <ListRow first={!email} title="WhatsApp" trailing={<Value text={formatPhone(profile.whatsapp)} />} /> : null}
      </ListGroup>
      {error ? <Feedback message={error} /> : null}
      <Button label="Guardar" loading={update.isPending} disabled={!trimmed} onPress={save} />
    </SafeAreaView>
  );
}

function Value({ text }: { text: string }) {
  return (
    <Text variant="caption" color={colors.muted} numberOfLines={1} style={{ flexShrink: 1 }}>
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.surface, paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, gap: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
