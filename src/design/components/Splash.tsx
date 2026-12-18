import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text as NativeText, View } from 'react-native';

import { colors, fonts, spacing } from '../tokens';
import { LogoMark } from './Logo';
import { Text } from './Text';

/** Same mark, size and place as the native splash, so the handoff does not jump. */
const MARK = 96;

function Dot({ delay }: { delay: number }) {
  const [opacity] = useState(() => new Animated.Value(0.35));
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.35, duration: 400, useNativeDriver: true }),
        Animated.delay(400 - delay),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, [delay, opacity]);
  return <Animated.View style={[styles.dot, { opacity }]} />;
}

export function Splash() {
  return (
    <View style={styles.screen} accessible accessibilityLabel="Telmoney. Preparando todo">
      <LogoMark size={MARK} color={colors.surface} />
      <View style={styles.words}>
        <NativeText style={styles.wordmark}>
          <NativeText style={{ fontFamily: fonts.displayMedium }}>tel</NativeText>
          <NativeText style={{ fontFamily: fonts.displayExtraBold }}>money</NativeText>
        </NativeText>
        <Text variant="callout" color="rgba(255,255,255,0.86)">
          Tu dinero, claro.
        </Text>
      </View>
      <View style={styles.footer}>
        <View style={styles.dots}>
          <Dot delay={0} />
          <Dot delay={130} />
          <Dot delay={260} />
        </View>
        <Text variant="footnote" color="rgba(255,255,255,0.86)">
          Preparando todo…
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' },
  words: { position: 'absolute', top: '50%', marginTop: MARK / 2 + spacing.lg, alignItems: 'center', gap: spacing.xs },
  wordmark: { fontSize: 28, lineHeight: 34, letterSpacing: -1.1, color: colors.surface },
  footer: { position: 'absolute', bottom: 64, alignItems: 'center', gap: spacing.sm },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.surface },
});
