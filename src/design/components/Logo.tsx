import { Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { colors, fonts, spacing } from '../tokens';
import { logoPath, logoViewBox } from './logoPath';

export function LogoMark({ size = 24, color = colors.brand }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox={logoViewBox}>
      <Path d={logoPath} fill={color} fillRule="evenodd" />
    </Svg>
  );
}

export function LogoTile({ size = 40 }: { size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.26,
        backgroundColor: colors.brand,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <LogoMark size={size * 0.7} color={colors.surface} />
    </View>
  );
}

export function Logo({ size = 40 }: { size?: number }) {
  const fontSize = size * 0.65;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel="Telmoney" style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
      <LogoTile size={size} />
      <Text style={{ fontSize, lineHeight: fontSize * 1.2, letterSpacing: fontSize * -0.04, color: colors.ink }}>
        <Text style={{ fontFamily: fonts.displayMedium }}>tel</Text>
        <Text style={{ fontFamily: fonts.displayExtraBold, color: colors.brand }}>money</Text>
      </Text>
    </View>
  );
}
