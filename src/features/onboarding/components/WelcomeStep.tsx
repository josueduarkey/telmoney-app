import { StyleSheet, View } from 'react-native';

import { colors, Field, IconTile, icons, spacing, Text, tones, type IconName } from '@/design';

import type { Onboarding } from '../hooks';
import { StepIntro } from './StepIntro';

const perks: { title: string; text: string; icon: IconName; tone: { tint: string; text: string } }[] = [
  { title: 'Todas tus cuentas juntas', text: 'Bancos, billeteras y efectivo en un solo total.', icon: icons.wallet, tone: tones.green },
  { title: 'En qué se te va', text: 'Tus gastos por categoría, con colores.', icon: { ios: 'chart.pie', android: 'pie_chart' }, tone: tones.orange },
  { title: 'Anotas en segundos', text: 'Con el +, tu voz o una foto del recibo.', icon: icons.plus, tone: tones.blue },
];

export function WelcomeStep({ flow }: { flow: Onboarding }) {
  return (
    <>
      <StepIntro title="Hola. Armemos tu Telmoney." subtitle="Son 5 pasos cortos y casi todo es tocar. Menos de un minuto." />
      <View style={styles.perks}>
        {perks.map((perk) => (
          <View key={perk.title} style={styles.perk}>
            <IconTile icon={perk.icon} tone={perk.tone} />
            <View style={{ flex: 1 }}>
              <Text variant="bodyStrong">{perk.title}</Text>
              <Text variant="caption" color={colors.muted}>
                {perk.text}
              </Text>
            </View>
          </View>
        ))}
      </View>
      <Field
        label="¿Cómo te llamamos? (opcional)"
        value={flow.name}
        onChangeText={flow.setName}
        maxLength={24}
        autoComplete="given-name"
        textContentType="givenName"
        placeholder="Tu nombre"
      />
    </>
  );
}

const styles = StyleSheet.create({
  perks: { gap: spacing.lg },
  perk: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});
