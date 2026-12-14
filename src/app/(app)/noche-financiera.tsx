import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { errorMessage, isApiError } from '@/core/api/errors';
import { colors, EmptyState, ErrorState, HeaderButton, icons, LoadingState, spacing, Text } from '@/design';
import { levelLabel, missingScoreMessage, ScoreBreakdown, scoreLevel, ScoreRing, useScore } from '@/features/score';
import { RequireWhatsApp } from '@/features/session';
import { shortDayLabel } from '@/lib/dates';

export default function NightSheet() {
  return (
    <RequireWhatsApp message="Conecta WhatsApp para ver tu resumen de la noche.">
      <SafeAreaView edges={['bottom']} style={styles.safe}>
        <View style={styles.header}>
          <Text variant="heading" accessibilityRole="header">
            Noche financiera
          </Text>
          <HeaderButton icon={icons.close} label="Cerrar" onPress={() => router.back()} />
        </View>
        <Night />
      </SafeAreaView>
    </RequireWhatsApp>
  );
}

function Night() {
  const score = useScore();

  if (!score.data) {
    if (!score.error) return <LoadingState />;
    if (isApiError(score.error) && score.error.status === 403) {
      return <EmptyState icon={icons.lock} title="Es parte de Pro" message={score.error.message} />;
    }
    return <ErrorState message={errorMessage(score.error)} onRetry={score.refetch} />;
  }

  const { puntaje, dia, componentes, motivo_sin_datos } = score.data;
  if (puntaje == null) return <EmptyState icon={icons.moon} title="Todavía no hay puntaje" message={missingScoreMessage(motivo_sin_datos)} />;

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.body}>
      <View style={styles.hero}>
        <ScoreRing score={puntaje} />
        <Text variant="bodyStrong">{levelLabel[scoreLevel(puntaje)]}</Text>
        <Text variant="caption" color={colors.muted}>
          {shortDayLabel(dia)}
        </Text>
      </View>
      <ScoreBreakdown components={componentes} />
      <Text variant="footnote" color={colors.muted} align="center">
        Se calcula con lo que anotas, igual que en WhatsApp.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: spacing.xl, paddingRight: spacing.md, paddingTop: spacing.lg },
  body: { padding: spacing.xl, gap: spacing.xl },
  hero: { alignItems: 'center', gap: spacing.sm },
});
