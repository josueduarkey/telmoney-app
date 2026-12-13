import { Pressable } from 'react-native';

import { touchTarget } from '../tokens';
import { Icon, type IconName } from './Icon';

type Props = { icon: IconName; label: string; onPress: () => void };

export function HeaderButton({ icon, label, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => ({ minWidth: touchTarget - 8, height: touchTarget - 8, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.6 : 1 })}
    >
      <Icon name={icon} size={22} weight="semibold" />
    </Pressable>
  );
}
