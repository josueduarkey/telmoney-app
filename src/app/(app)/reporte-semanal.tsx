import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage } from '@/core/api/errors';
import { formatMoney } from '@/lib/money';
import { Button, categoryLabel, categoryStyle, colors, ErrorState, HeaderButton, icons, LoadingState, LogoTile, radii, spacing, Text, Toggle } from '@/design';
import { useWeeklyReport } from '@/features/report';
import { RequireWhatsApp } from '@/features/session';

export default function WeeklyReportSheet() {
  return (
    <RequireWhatsApp message="Conecta WhatsApp para ver el reporte de la semana.">
      <Report />
    </RequireWhatsApp>
  );
}

function Report() {
  const week = useWeeklyReport();
  const slices = [...(week.report?.slices ?? [])].sort((a, b) => b.amount - a.amount).slice(0, 3);

  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.header}>
        <Text variant="heading" accessibilityRole="header">
          Reporte semanal
        </Text>
        <HeaderButton icon={icons.close} label="Cerrar" onPress={() => router.back()} />
      </View>
      {week.isPending || week.error || !week.report ? (
        week.error ? <ErrorState message={errorMessage(week.error)} onRetry={week.refetch} /> : <LoadingState />
      ) : (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.body}>
          <Text variant="body" color={colors.muted}>
            Así se ve tu resumen de los últimos 7 días: cuánto gastaste, en qué y cuánto te entró.
          </Text>
          <View style={styles.preview}>
            <View style={styles.previewHead}>
              <LogoTile size={28} />
              <View style={{ flex: 1 }}>
                <Text variant="caption" style={{ fontFamily: 'Inter_600SemiBold' }}>
                  Telmoney · Reporte semanal
                </Text>
                <Text variant="footnote" color={colors.muted}>
                  Últimos 7 días
                </Text>
              </View>
            </View>
            <View style={styles.previewBody}>
              <View style={styles.pair}>
                <View style={styles.stat}>
                  <Text variant="footnote" color={colors.muted}>
                    Gastaste
                  </Text>
                  <Text variant="heading" tabular>
                    {formatMoney(week.report.spent)}
                  </Text>
                </View>
                <View style={[styles.stat, { backgroundColor: colors.brandTint }]}>
                  <Text variant="footnote" color={colors.brandDark}>
                    Te entró
                  </Text>
                  <Text variant="heading" color={colors.brandDark} tabular>
                    {formatMoney(week.income)}
                  </Text>
                </View>
              </View>
              {slices.length ? (
                <View style={{ gap: spacing.sm }}>
                  <Text variant="overline" color={colors.muted}>
                    MÁS GASTO
                  </Text>
                  {slices.map((slice) => (
                    <View key={slice.name} style={styles.slice}>
                      <View style={[styles.dot, { backgroundColor: categoryStyle(slice.name).solid }]} />
                      <Text style={{ flex: 1 }} numberOfLines={1}>
                        {categoryLabel(slice.name)}
                      </Text>
                      <Text variant="bodyStrong" tabular>
                        {formatMoney(slice.amount)}
                      </Text>
                    </View>
                  ))}
                </View>
              ) : (
                <Text variant="caption" color={colors.muted}>
                  No registraste gastos en estos 7 días.
                </Text>
              )}
              <Text variant="footnote" color={colors.muted}>
                Con tus movimientos de los últimos 7 días.
              </Text>
            </View>
          </View>

          <View style={styles.delivery}>
            <View style={styles.deliveryRow}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text>Por WhatsApp</Text>
                <Text variant="caption" color={colors.muted}>
                  Enviar el reporte viene después
                </Text>
              </View>
              <Toggle value={false} disabled onValueChange={() => undefined} />
            </View>
            <View style={[styles.deliveryRow, styles.deliveryDivider]}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text>Por correo</Text>
                <Text variant="caption" color={colors.muted}>
                  Enviar el reporte viene después
                </Text>
              </View>
              <Toggle value={false} disabled onValueChange={() => undefined} />
            </View>
          </View>

          <View style={styles.actions}>
            <Button label="Enviar prueba" variant="tonal" disabled style={{ flex: 1 }} />
            <Button label="Guardar" disabled style={{ flex: 1 }} />
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: spacing.xl, paddingRight: spacing.md, paddingTop: spacing.lg },
  body: { flex: 1, padding: spacing.xl, gap: 14 },
  preview: { borderWidth: 1, borderColor: colors.line, borderRadius: radii.lg, overflow: 'hidden' },
  previewHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: colors.surfaceAlt, borderBottomWidth: 1, borderBottomColor: colors.line },
  previewBody: { padding: 14, gap: 10 },
  pair: { flexDirection: 'row', gap: spacing.sm },
  stat: { flex: 1, gap: 2, paddingHorizontal: 12, paddingVertical: 10, borderRadius: radii.md, backgroundColor: colors.surfaceAlt },
  slice: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 10, height: 10, borderRadius: 5 },
  delivery: { borderWidth: 1, borderColor: colors.line, borderRadius: radii.lg, overflow: 'hidden' },
  deliveryRow: { minHeight: 64, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  deliveryDivider: { borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: colors.line },
  actions: { flexDirection: 'row', gap: spacing.sm },
});
