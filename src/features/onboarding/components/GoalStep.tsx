import { Pressable, StyleSheet, View } from 'react-native';

import { colors, Icon, IconTile, icons, radii, spacing, Text, tones, type IconName } from '@/design';

import { goals, type Goal } from '../drafts';
import type { Onboarding } from '../hooks';
import { StepIntro } from './StepIntro';

const looks: Record<Goal, { icon: IconName; tone: { tint: string; text: string } }> = {
  gastos: { icon: { ios: 'chart.line.downtrend.xyaxis', android: 'trending_down' }, tone: tones.red },
  categorias: { icon: { ios: 'chart.pie', android: 'pie_chart' }, tone: tones.orange },
  quincena: { icon: icons.calendar, tone: tones.blue },
  suscripciones: { icon: { ios: 'arrow.triangle.2.circlepath', android: 'autorenew' }, tone: tones.pink },
  ahorro: { icon: icons.target, tone: tones.green },
};

export function GoalStep({ flow, firstName }: { flow: Onboarding; firstName: string }) {
  return (
    <>
      <StepIntro title={firstName ? `¿Qué quieres lograr, ${firstName}?` : '¿Qué quieres lograr?'} subtitle="Elige una o varias." />
      <View style={styles.grid}>
        {goals.map((goal, index) => {
          const on = flow.goals.includes(goal.id);
          const look = looks[goal.id];
          const wide = index === goals.length - 1;
          return (
            <Pressable
              key={goal.id}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              onPress={() => flow.toggleGoal(goal.id)}
              style={({ pressed }) => [
                styles.card,
                wide ? styles.wide : styles.half,
                on ? { backgroundColor: look.tone.tint, borderColor: look.tone.text, borderWidth: 2 } : null,
                pressed && { opacity: 0.8 },
              ]}
            >
              <IconTile icon={look.icon} tone={on ? { tint: colors.surface, text: look.tone.text } : look.tone} />
              <Text variant="bodyStrong" style={wide ? { flex: 1 } : undefined}>
                {goal.label}
              </Text>
              {on ? <Icon name={icons.check} size={18} color={look.tone.text} style={styles.check} /> : null}
            </Pressable>
          );
        })}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  card: { borderRadius: radii.lg, borderWidth: 1, borderColor: colors.lineStrong, padding: spacing.lg, gap: spacing.md, backgroundColor: colors.surface },
  half: { flexBasis: '45%', flexGrow: 1, minHeight: 120, justifyContent: 'space-between' },
  wide: { width: '100%', minHeight: 72, flexDirection: 'row', alignItems: 'center' },
  check: { position: 'absolute', top: spacing.md, right: spacing.md },
});
