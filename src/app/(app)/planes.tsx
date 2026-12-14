import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, colors, fonts, HeaderButton, Icon, icons, ListGroup, ListRow, SectionHeader, spacing, Text } from '@/design';
import { planOptions, planSummary, RequireWhatsApp, usageRows, useMe, type PlanOption } from '@/features/session';
import { formatMoney } from '@/lib/money';

export default function PlansSheet() {
  return (
    <RequireWhatsApp message="Conecta WhatsApp para ver tu plan.">
      <Plans />
    </RequireWhatsApp>
  );
}

function Plans() {
  const me = useMe();
  if (!me.data?.vinculado) return null;
  const { plan, precios = [], uso } = me.data;
  const summary = planSummary(plan);

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <Text variant="heading" accessibilityRole="header">
          Planes
        </Text>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={() => router.back()} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.body}>
        <Card tone="brand" style={{ gap: spacing.xs }}>
          <Text variant="overline" color={colors.brandDark}>
            TU PLAN
          </Text>
          <Text variant="heading">{summary.pill}</Text>
          <Text variant="caption" color={colors.inkSoft}>
            {summary.detail}
          </Text>
        </Card>
        {uso ? (
          <View style={{ gap: spacing.sm }}>
            <SectionHeader title="Lo que llevas" overline />
            <ListGroup>
              {usageRows(uso).map(([label, value], index) => (
                <ListRow key={label} first={index === 0} title={label} trailing={<Text color={colors.muted} tabular>{value}</Text>} />
              ))}
            </ListGroup>
          </View>
        ) : null}
        {planOptions(precios).map((option) => (
          <PlanCard key={option.tier} option={option} current={plan.nivel === option.tier} />
        ))}
        <Text variant="footnote" color={colors.muted} align="center">
          Desde la app todavía no se puede cambiar de plan.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function PlanCard({ option, current }: { option: PlanOption; current: boolean }) {
  return (
    <Card style={current ? styles.current : undefined}>
      <View style={styles.planHead}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="heading">{option.name}</Text>
          {current ? (
            <Text variant="caption" color={colors.brandDark} style={{ fontFamily: fonts.semibold }}>
              Lo que tienes hoy
            </Text>
          ) : null}
        </View>
        <View style={{ alignItems: 'flex-end', gap: 2 }}>
          <Text variant="bodyStrong" tabular>
            {option.monthly ? `${formatMoney(option.monthly)} al mes` : 'Sin costo'}
          </Text>
          {option.yearly ? (
            <Text variant="caption" color={colors.muted} tabular>
              o {formatMoney(option.yearly)} al año
            </Text>
          ) : null}
        </View>
      </View>
      {option.features.map((feature) => (
        <View key={feature} style={styles.feature}>
          <Icon name={icons.check} size={16} color={colors.brand} weight="semibold" />
          <Text variant="callout" color={colors.inkSoft} style={{ flex: 1 }}>
            {feature}
          </Text>
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: spacing.xl, paddingRight: spacing.md, paddingTop: spacing.lg },
  body: { padding: spacing.xl, gap: spacing.lg },
  current: { borderColor: colors.brand, borderWidth: 2 },
  planHead: { flexDirection: 'row', gap: spacing.md },
  feature: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
