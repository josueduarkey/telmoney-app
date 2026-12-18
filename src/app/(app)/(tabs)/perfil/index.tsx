import { useAuth, useUser } from '@clerk/expo';
import Constants from 'expo-constants';
import { router, Stack } from 'expo-router';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { errorMessage } from '@/core/api/errors';
import { formatMoney } from '@/lib/money';
import {
  Bone,
  Button,
  colors,
  ErrorState,
  fonts,
  Icon,
  icons,
  ListGroup,
  ListRow,
  radii,
  Screen,
  SectionHeader,
  Skeleton,
  SkeletonRows,
  spacing,
  Text,
  Toggle,
  WhatsAppTile,
} from '@/design';
import { AccountLine, useActiveAccounts, useHiddenAccounts } from '@/features/accounts';
import { monthlyTotal, SubscriptionMarks, useFixedPayments, useIncomes } from '@/features/budget';
import { useCategories } from '@/features/categories';
import { useWeeklyReport } from '@/features/report';
import {
  alertsSummary,
  ConnectWhatsAppCard,
  hasWhatsApp,
  incomeSetting,
  mainIncome,
  nameInitials,
  payDatesLabel,
  planSummary,
  useDailyNumberModule,
  useHideBalances,
  useMe,
  useNightModule,
  useProfileSettings,
  useSimulatorModule,
  useUnlinkWhatsApp,
} from '@/features/session';

/** What a figure shows while it could not be loaded, instead of a zero that looks real. */
const NO_DATA = '–';

/** A count once its list arrives, a dash if it failed, and nothing yet while it loads. */
const countOf = (query: { data?: unknown; error: unknown }, count: number) => (query.data ? String(count) : query.error ? NO_DATA : undefined);

export default function ProfileScreen() {
  const [dailyNumber, setDailyNumber] = useDailyNumberModule();
  const [simulator, setSimulator] = useSimulatorModule();
  const [night, setNight] = useNightModule();
  const [hidden] = useHideBalances();
  const { signOut } = useAuth();
  const { user } = useUser();
  const me = useMe();
  const unlink = useUnlinkWhatsApp();
  const accounts = useActiveAccounts();
  const { isHidden } = useHiddenAccounts();
  const categories = useCategories();
  const fixed = useFixedPayments();
  const incomes = useIncomes();
  const week = useWeeklyReport();

  const profile = me.data?.vinculado ? me.data : null;
  const whatsapp = hasWhatsApp(me.data);
  const settings = useProfileSettings(!!profile);
  const name = profile?.usuario.nombre ?? user?.fullName ?? user?.firstName ?? 'Tu cuenta';
  const email = user?.primaryEmailAddress?.emailAddress;
  const plan = planSummary(profile?.plan);
  const incomeSource = mainIncome(incomes.data?.ingresos ?? []);
  const income = incomeSetting(incomeSource);
  const expenseCount = categories.expense.length;
  const incomeCount = categories.income.length;
  const weekSpent = week.report ? `Últimos 7 días · ${formatMoney(week.report.spent)}` : 'El resumen de tu semana';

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

  const refresh = () => Promise.all([me.refetch(), accounts.refetch(), categories.refetch(), fixed.refetch(), incomes.refetch(), week.refetch(), profile ? settings.refetch() : null]);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen headerless refreshing={me.isRefetching} onRefresh={refresh}>
        <Text variant="title" accessibilityRole="header">
          Tu perfil
        </Text>

        <View style={styles.hero}>
          <View style={styles.identity}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{nameInitials(name)}</Text>
            </View>
            <View style={styles.identityText}>
              <Text variant="heading" numberOfLines={1}>
                {name}
              </Text>
              {email ? (
                <Text variant="caption" color={colors.inkSoft} numberOfLines={1}>
                  {email}
                </Text>
              ) : null}
            </View>
            {profile ? (
              <Pressable accessibilityRole="button" accessibilityLabel="Editar perfil" onPress={() => router.push('/editar-perfil')} style={styles.edit}>
                <Icon name={icons.pencil} size={20} />
              </Pressable>
            ) : null}
          </View>

          <View style={styles.stats}>
            <Stat value={countOf(accounts, accounts.accounts.length)} label="Cuentas" onPress={() => router.navigate('/inicio')} />
            <Stat value={countOf(categories, categories.all.length)} label="Categorías" onPress={() => router.push('/perfil/categorias')} />
            <Stat value={countOf(fixed, fixed.data?.length ?? 0)} label="Suscripciones" onPress={() => router.navigate('/presupuesto')} />
          </View>

          <View style={styles.plan}>
            <View style={styles.pill}>
              <Text variant="footnote" color="#FFFFFF" style={styles.pillText}>
                {plan.pill}
              </Text>
            </View>
            <Text variant="caption" color={colors.inkSoft} numberOfLines={2} style={{ flex: 1 }}>
              {plan.detail}
            </Text>
            {profile ? (
              <Pressable accessibilityRole="button" onPress={() => router.push('/planes')} hitSlop={8} style={styles.plans}>
                <Text variant="callout" color={colors.brandDark} style={{ fontFamily: fonts.semibold }}>
                  Ver planes
                </Text>
              </Pressable>
            ) : null}
          </View>
        </View>

        {profile ? (
          <View style={styles.section}>
            <SectionHeader title="Cuentas y bancos" overline />
            {!accounts.data ? (
              accounts.error ? (
                <ErrorState message={errorMessage(accounts.error)} onRetry={accounts.refetch} />
              ) : (
                <Skeleton>
                  <SkeletonRows count={3} />
                </Skeleton>
              )
            ) : (
              <ListGroup>
                {accounts.accounts.slice(0, 3).map((account, index) => (
                  <AccountLine key={account.id} account={account} first={index === 0} hidden={hidden} concealed={isHidden(account.id)} />
                ))}
                {accounts.accounts.length > 3 ? (
                  <ListRow
                    chevron
                    title="Ver todas"
                    subtitle={`${accounts.accounts.length} cuentas`}
                    onPress={() => router.push('/perfil/cuentas')}
                  />
                ) : null}
                <ListRow
                  first={accounts.accounts.length === 0}
                  title="Agregar cuenta"
                  leading={<Icon name={icons.plus} size={18} color={colors.ink} />}
                  onPress={() => router.push('/nueva-cuenta')}
                />
              </ListGroup>
            )}
            <Text variant="footnote" color={colors.muted}>
              Tú escribes el saldo. Telmoney no se conecta a tu banco ni pide claves.
            </Text>
          </View>
        ) : (
          <ConnectWhatsAppCard message="Así la app muestra lo que registras con el bot." />
        )}

        {profile ? (
          <View style={styles.section}>
            <SectionHeader title="Conexiones" overline />
            {whatsapp ? null : <ConnectWhatsAppCard message="Anota tus gastos con un mensaje y recibe tus avisos de cobros." />}
            <ListGroup>
              {whatsapp ? (
                <ListRow
                  first
                  title="Sincronizar con WhatsApp"
                  subtitle="Lo que anotes allá aparece aquí"
                  leading={<WhatsAppTile size={22} />}
                  trailing={
                    <Toggle
                      value
                      disabled={unlink.isPending}
                      onValueChange={(on) => {
                        if (!on) confirmUnlink();
                      }}
                    />
                  }
                />
              ) : null}
              <ListRow
                first={!whatsapp}
                chevron
                title="Suscripciones"
                trailing={
                  <Text variant="caption" color={colors.muted} tabular>
                    {fixed.data ? `${formatMoney(monthlyTotal(fixed.data))}/mes` : NO_DATA}
                  </Text>
                }
                leading={
                  (fixed.data ?? []).length ? (
                    <SubscriptionMarks names={(fixed.data ?? []).map((item) => item.nombre)} />
                  ) : (
                    <Icon name={icons.transfer} size={22} />
                  )
                }
                onPress={() => router.navigate('/presupuesto')}
              />
            </ListGroup>
          </View>
        ) : null}

        {profile ? (
          <View style={styles.section}>
            <SectionHeader title="Organizar y reportes" overline />
            <ListGroup>
              <ListRow
                first
                chevron
                title="Categorías"
                subtitle={categories.data ? `${expenseCount} de gasto · ${incomeCount} de ingreso` : 'De gasto y de ingreso'}
                leading={<Icon name={icons.grid} size={22} />}
                onPress={() => router.push('/perfil/categorias')}
              />
              <ListRow
                chevron
                title="Reporte semanal"
                subtitle={weekSpent}
                leading={<Icon name={icons.mail} size={22} />}
                onPress={() => router.push('/reporte-semanal')}
              />
            </ListGroup>
          </View>
        ) : null}

        <View style={styles.section}>
          <SectionHeader title="Módulos" overline />
          <ListGroup>
            <ListRow
              first
              title="Número del día"
              subtitle="Cuánto puedes gastar hoy, en Inicio"
              trailing={<Toggle value={dailyNumber} onValueChange={setDailyNumber} />}
            />
            <ListRow
              title="Simulador de compras"
              subtitle="¿Me alcanza para esto?"
              trailing={<Toggle value={simulator} onValueChange={setSimulator} />}
            />
            <ListRow
              title="Noche financiera"
              subtitle="Tu puntaje del día"
              trailing={<Toggle value={night} onValueChange={setNight} />}
            />
          </ListGroup>
          <Text variant="footnote" color={colors.muted}>
            Lo que actives aparece en Inicio.
          </Text>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Ajustes" overline />
          <ListGroup>
            <ListRow first title="Fechas de pago" trailing={<Text variant="body" color={colors.muted}>{incomes.data ? payDatesLabel(incomeSource) : NO_DATA}</Text>} />
            <ListRow
              title={income.label}
              trailing={
                <Text variant="body" color={colors.muted} tabular>
                  {!incomes.data ? NO_DATA : income.amount == null ? 'Sin monto' : formatMoney(income.amount)}
                </Text>
              }
            />
            {profile ? (
              <ListRow
                chevron
                title="Avisos de cobros"
                subtitle={alertsSummary(settings.data?.avisos_pagos) || 'Antes de cada cobro'}
                onPress={() => router.push('/avisos-cobros')}
              />
            ) : null}
            <ListRow title="Idioma" trailing={<Text variant="body" color={colors.muted}>Español</Text>} />
          </ListGroup>
        </View>

        <ListGroup>
          <Pressable accessibilityRole="button" onPress={confirmSignOut} style={({ pressed }) => [styles.signOut, pressed && { opacity: 0.7 }]}>
            <Icon name={icons.signOut} size={22} color={colors.danger} />
            <Text variant="body" color={colors.danger}>
              Cerrar sesión
            </Text>
          </Pressable>
        </ListGroup>

        <Button label="Borrar cuenta" variant="dangerText" onPress={() => router.push('/borrar-cuenta')} />

        <Text variant="footnote" color={colors.faint} align="center">
          Telmoney {Constants.expoConfig?.version} · Telmoney no mueve tu dinero.
        </Text>
      </Screen>
    </>
  );
}

function Stat({ value, label, onPress }: { value?: string; label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.stat, pressed && { opacity: 0.7 }]}>
      {value === undefined ? (
        <Skeleton>
          <Bone width={22} height={18} lineHeight={26} />
        </Skeleton>
      ) : (
        <Text variant="heading" tabular>
          {value}
        </Text>
      )}
      <Text variant="footnote" color={colors.muted} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: { gap: 14, padding: 18, borderRadius: 22, backgroundColor: colors.brandTint, borderWidth: 1, borderColor: colors.line },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.brand,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.displayBold, fontSize: 22, lineHeight: 26, color: '#FFFFFF' },
  identityText: { flex: 1, minWidth: 0, gap: 2 },
  edit: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stats: { flexDirection: 'row', gap: spacing.sm },
  stat: { flex: 1, minHeight: 60, justifyContent: 'center', gap: 2, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radii.md, backgroundColor: colors.surface },
  plan: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 12, paddingRight: 6, paddingVertical: 6, borderRadius: radii.md, backgroundColor: colors.surface },
  pill: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: radii.pill, backgroundColor: colors.ink },
  pillText: { fontFamily: fonts.displayBold, lineHeight: 18 },
  plans: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  section: { gap: spacing.sm },
  signOut: { minHeight: 56, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});
