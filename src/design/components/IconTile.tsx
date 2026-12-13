import { View } from 'react-native';

import type { Tone } from '../categories';
import { radii } from '../tokens';
import { Icon, type IconName } from './Icon';

type Props = { icon: IconName; tone: Pick<Tone, 'tint' | 'text'>; size?: number };

export function IconTile({ icon, tone, size = 40 }: Props) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size >= 40 ? radii.md - 2 : radii.sm,
        backgroundColor: tone.tint,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon name={icon} size={size / 2} color={tone.text} />
    </View>
  );
}
