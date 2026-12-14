import { StyleSheet, View } from 'react-native';

import { colors, ListGroup, ProgressBar, spacing, Text } from '@/design';

import type { ScoreComponent } from '../types';

export function ScoreBreakdown({ components }: { components: ScoreComponent[] }) {
  return (
    <ListGroup>
      {components.map((item, index) => (
        <View key={item.clave} style={[styles.row, index > 0 && styles.divider]}>
          <View style={styles.top}>
            <Text variant="bodyStrong">{item.nombre}</Text>
            <Text variant="caption" color={colors.muted} tabular>
              {item.puntos} de {item.peso}
            </Text>
          </View>
          <ProgressBar value={item.peso > 0 ? item.puntos / item.peso : 0} label={`${item.nombre}, ${item.puntos} de ${item.peso}`} />
          <Text variant="caption" color={colors.muted}>
            {item.detalle}
          </Text>
        </View>
      ))}
    </ListGroup>
  );
}

const styles = StyleSheet.create({
  row: { gap: spacing.sm, padding: 14 },
  divider: { borderTopWidth: StyleSheet.hairlineWidth * 2, borderTopColor: colors.line },
  top: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
});
