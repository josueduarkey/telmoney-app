import { Pressable, StyleSheet, View } from 'react-native';

import { colors, Icon, icons, Money, Text } from '@/design';

type Props = { total: number; hidden: boolean; concealed?: number; onToggle: () => void };

export function BalanceSummary({ total, hidden, concealed = 0, onToggle }: Props) {
  return (
    <View style={{ gap: 6 }}>
      <View style={styles.top}>
        <Text variant="overline" color={colors.muted}>
          EN TUS CUENTAS
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={hidden ? 'Mostrar saldos' : 'Ocultar saldos'}
          onPress={onToggle}
          hitSlop={8}
          style={styles.eye}
        >
          <Icon name={hidden ? icons.eyeOff : icons.eye} size={20} color={colors.muted} />
        </Pressable>
      </View>
      <Money amount={total} variant="display" hidden={hidden} />
      <Text variant="caption" color={colors.muted}>
        Lo que deberías tener, según lo que anotaste
        {concealed ? `. Sin contar ${concealed === 1 ? '1 cuenta oculta' : `${concealed} cuentas ocultas`}` : ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 20 },
  eye: { width: 44, height: 44, marginRight: -12, alignItems: 'center', justifyContent: 'center' },
});
