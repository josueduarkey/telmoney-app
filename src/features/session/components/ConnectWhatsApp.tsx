import type { ReactNode } from 'react';
import { View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { Button, Card, colors, Feedback, Screen, spacing, Text, WhatsAppTile } from '@/design';

import { useLinkWhatsApp, useMe, useRefetchMeOnFocus } from '../hooks';

export function ConnectWhatsAppCard({ message }: { message: string }) {
  const link = useLinkWhatsApp();
  const me = useMe();
  useRefetchMeOnFocus(link.isSuccess);

  return (
    <Card style={{ gap: spacing.lg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <WhatsAppTile size={44} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="bodyStrong">Conecta tu WhatsApp</Text>
          <Text variant="callout" color={colors.muted}>
            {message}
          </Text>
        </View>
      </View>
      {link.data ? (
        <Text variant="caption" color={colors.muted}>
          Tu código: {link.data.codigo}. Vence en 10 minutos.
        </Text>
      ) : null}
      {link.error ? <Feedback message={errorMessage(link.error)} /> : null}
      <Button label="Abrir WhatsApp" size="md" loading={link.isPending} onPress={() => link.mutate()} />
      {link.isSuccess ? (
        <Button label="Ya lo conecté" variant="secondary" size="md" loading={me.isFetching} onPress={() => me.refetch()} />
      ) : null}
    </Card>
  );
}

export function RequireWhatsApp({ message, children }: { message: string; children: ReactNode }) {
  const me = useMe();
  if (me.data?.vinculado) return children;
  return (
    <Screen>
      <ConnectWhatsAppCard message={message} />
    </Screen>
  );
}
