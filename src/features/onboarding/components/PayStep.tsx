import { StyleSheet, View } from 'react-native';

import { Chip, colors, Field, radii, spacing, Text, Toggle } from '@/design';

import { payPlans } from '../drafts';
import type { Onboarding } from '../hooks';
import { StepIntro } from './StepIntro';

export function PayStep({ flow }: { flow: Onboarding }) {
  return (
    <>
      <StepIntro title="¿Cuándo te pagan?" subtitle="Último paso. Sirve para ver tus gastos por quincena." />
      <View accessibilityRole="radiogroup" accessibilityLabel="Días de pago" style={styles.pills}>
        {payPlans.map((plan) => (
          <Chip key={plan.value} label={plan.label} selected={flow.pay === plan.value} onPress={() => flow.setPay(plan.value)} />
        ))}
      </View>
      {flow.pay !== 'otro' ? (
        <Field
          label={flow.pay === 'quincenal' ? 'Tu ingreso por quincena (opcional)' : 'Tu ingreso del mes (opcional)'}
          value={flow.income}
          onChangeText={flow.setIncome}
          keyboardType="decimal-pad"
          placeholder="0.00"
        />
      ) : null}
      <View style={styles.switchRow}>
        <View style={{ flex: 1 }}>
          <Text variant="bodyStrong">Mostrarme cuánto puedo gastar hoy</Text>
          <Text variant="caption" color={colors.muted}>
            Número del día. Viene apagado.
          </Text>
        </View>
        <Toggle value={flow.dailyNumber} onValueChange={flow.setDailyNumber} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radii.lg, backgroundColor: colors.surfaceAlt },
});
