import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { colors } from '../tokens';
import { logoPath, logoViewBox } from './logoPath';

export function LogoMark({ size = 24, color = colors.brand }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox={logoViewBox} accessibilityLabel="Telmoney">
      <Path d={logoPath} fill={color} fillRule="evenodd" />
    </Svg>
  );
}

export function LogoTile({ size = 56 }: { size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        backgroundColor: colors.brand,
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: `0 ${size * 0.12}px ${size * 0.35}px rgba(14,159,110,0.28)`,
      }}
    >
      <LogoMark size={size * 0.72} color={colors.surface} />
    </View>
  );
}
