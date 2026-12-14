import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { env } from '@/core/config/env';
import { colors, fonts, Text } from '@/design';

import { subscriptionDomain } from '../brands';
import { nameInitial } from '../subscriptions';

type Props = { name: string; tint?: string; color?: string; size?: number };

export function SubscriptionMark({ name, tint = colors.surfaceAlt, color = colors.ink, size = 40 }: Props) {
  const domain = subscriptionDomain(name);
  const clientId = env.brandfetchClientId;
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const showLogo = Boolean(domain && clientId && !failed);

  return (
    <View
      style={[
        styles.mark,
        {
          width: size,
          height: size,
          borderRadius: size * 0.28,
          backgroundColor: ready ? colors.surface : tint,
          borderColor: ready ? colors.line : 'transparent',
        },
      ]}
    >
      {ready ? null : (
        <Text style={[styles.initial, { color, fontSize: size * 0.4, lineHeight: size * 0.48 }]}>{nameInitial(name)}</Text>
      )}
      {showLogo ? (
        <Image
          source={{
            uri: `https://cdn.brandfetch.io/${domain}?c=${clientId}`,
            headers: { Referer: env.apiUrl },
          }}
          cachePolicy="none"
          contentFit="contain"
          accessibilityElementsHidden
          importantForAccessibility="no"
          onLoad={() => setReady(true)}
          onError={() => {
            setFailed(true);
            setReady(false);
          }}
          style={[styles.logo, { opacity: ready ? 1 : 0 }]}
        />
      ) : null}
    </View>
  );
}

export function SubscriptionMarks({ names, size = 28 }: { names: string[]; size?: number }) {
  const shown = names.filter(Boolean).slice(0, 3);
  if (!shown.length) return null;
  return (
    <View style={styles.stack}>
      {shown.map((name, index) => (
        <View key={`${name}-${index}`} style={index > 0 && { marginLeft: -8 }}>
          <SubscriptionMark name={name} size={size} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  mark: { alignItems: 'center', justifyContent: 'center', borderWidth: 1, overflow: 'hidden' },
  initial: { fontFamily: fonts.displaySemibold },
  logo: { position: 'absolute', top: 6, right: 6, bottom: 6, left: 6 },
  stack: { flexDirection: 'row', alignItems: 'center' },
});
