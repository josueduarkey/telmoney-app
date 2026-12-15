import { View } from 'react-native';

import { HeaderButton, icons, spacing, Text } from '@/design';

import { DateChip } from './DateChip';

type Props = { label: string; value: string | null; onChange: (value: string | null) => void; minimum?: Date };

/** An optional date, today or later, that can be taken off again. */
export function DueDateField({ label, value, onChange, minimum }: Props) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
      <Text variant="caption">{label}</Text>
      <DateChip value={value} onChange={onChange} placeholder="Sin fecha" minimum={minimum} maximum={null} />
      {value ? <HeaderButton icon={icons.close} label="Quitar fecha" onPress={() => onChange(null)} /> : null}
    </View>
  );
}
