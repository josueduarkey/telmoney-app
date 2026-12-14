import { useAuth, useUser } from '@clerk/expo';
import Constants from 'expo-constants';
import { Alert, View } from 'react-native';

import { Card, colors, Icon, IconTile, icons, ListGroup, ListRow, Screen, SectionHeader, spacing, Text, Toggle, tones, WhatsAppTile } from '@/design';
import { ConnectWhatsAppCard, useDailyNumberModule, useMe, useUnlinkWhatsApp } from '@/features/session';
import { parseISODate } from '@/lib/dates';
import { formatPhone } from '@/lib/phone';

const planNames: Record<string, string> = { gratis: 'Gratis', starter: 'Starter', pro: 'Pro' };

function formatDate(value: string | null | undefined) {
  if (!value) return null;
  return parseISODate(value).toLocaleDateString('es-SV', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function ProfileScreen() {
  const [dailyNumber, setDailyNumber] = useDailyNumberModule();
  const { signOut } = useAuth();
  const { user } = useUser();
  const me = useMe();
  const unlink = useUnlinkWhatsApp();
  const profile = me.data?.vinculado ? me.data : null;
  const name = profile?.usuario.nombre ?? user?.firstName ?? 'Tu cuenta';
  const email = user?.primaryEmailAddress?.emailAddress;
  const plan = profile?.plan;
  const until = formatDate(plan?.pagado_hasta ?? plan?.prueba_hasta);

  const confirmUnlink = () =>
    Alert.alert('¿Desconectar WhatsApp?', 'La app deja de ver tus datos. En el bot no se borra nada.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Desconectar', style: 'destructive', onPress: () => unlink.mutate() },
    ]);

  const confirmSignOut = () =>
    Alert.alert('¿Cerrar sesión?', undefined, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Cerrar sesión', style: 'destructive', onPress: () => signOut() },
    ]);

  return (
    <Screen>
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.lg }}>
        <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: colors.brandTint, alignItems: 'center', justifyContent: 'center' }}>
          <Text variant="heading" color={colors.brandDark}>
            {name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="bodyStrong" numberOfLines={1}>
            {name}
          </Text>
          {email ? (
            <Text variant="caption" color={colors.muted} numberOfLines={1}>
              {email}
            </Text>
          ) : null}
        </View>
      </Card>

      {profile ? (
        <View style={{ gap: spacing.md }}>
          <SectionHeader title="Cuenta" overline />
          <ListGroup>
            <ListRow
              first
              title={`Plan ${plan?.nivel ? planNames[plan.nivel] ?? plan.nivel : 'vencido'}`}
              subtitle={until ? `${plan?.pagado_hasta ? 'Pagado hasta' : 'Prueba hasta'} el ${until}` : undefined}
              leading={<IconTile icon={icons.card} tone={tones.violet} size={36} />}
            />
            <ListRow
              title="WhatsApp"
              subtitle={profile?.usuario.whatsapp ? formatPhone(profile.usuario.whatsapp) : 'Conectado'}
              leading={<WhatsAppTile size={36} />}
              trailing={
                <Text variant="caption" color={colors.danger} onPress={confirmUnlink} suppressHighlighting>
                  Desconectar
                </Text>
              }
            />
          </ListGroup>
        </View>
      ) : (
        <ConnectWhatsAppCard message="Así la app muestra lo que registras con el bot." />
      )}

      <View style={{ gap: spacing.md }}>
        <SectionHeader title="Módulos" overline />
        <ListGroup>
          <ListRow
            first
            title="Número del día"
            subtitle="Cuánto puedes gastar hoy, en Inicio"
            leading={<IconTile icon={icons.sparkle} tone={tones.yellow} size={36} />}
            trailing={<Toggle value={dailyNumber} onValueChange={setDailyNumber} />}
          />
        </ListGroup>
      </View>

      <ListGroup>
        <ListRow
          first
          title="Cerrar sesión"
          leading={<Icon name={icons.signOut} size={20} color={colors.danger} />}
          onPress={confirmSignOut}
        />
      </ListGroup>

      <Text variant="footnote" color={colors.faint} align="center">
        Telmoney {Constants.expoConfig?.version} · Telmoney no mueve tu dinero.
      </Text>
    </Screen>
  );
}
