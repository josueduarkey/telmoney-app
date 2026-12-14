import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/design';

export const TAB_BAR_HEIGHT = 64;
const GAP = 12;

export function useTabBarBottom() {
  const insets = useSafeAreaInsets();
  return Platform.OS === 'ios' ? Math.max(insets.bottom - 14, GAP) : insets.bottom + GAP;
}

export function FloatingTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const bottom = useTabBarBottom();
  return (
    <View style={[styles.bar, { bottom }]} accessibilityRole="tablist">
      {Platform.OS === 'ios' ? <BlurView intensity={40} tint="light" style={StyleSheet.absoluteFill} /> : null}
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const focused = state.index === index;
        const color = focused ? colors.ink : colors.muted;
        const onPress = () => {
          const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) {
            Haptics.selectionAsync();
            navigateToTab(route.key);
          }
        };
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={options.title ?? route.name}
            onPress={onPress}
            onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
            style={[styles.tab, focused && styles.active]}
          >
            {options.tabBarIcon?.({ focused, color, size: 24 })}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 16,
    right: 16,
    height: TAB_BAR_HEIGHT,
    borderRadius: TAB_BAR_HEIGHT / 2,
    padding: 5,
    gap: 2,
    flexDirection: 'row',
    overflow: 'hidden',
    backgroundColor: Platform.OS === 'ios' ? 'rgba(255,255,255,0.62)' : 'rgba(255,255,255,0.96)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
    boxShadow: '0 0 0 1px rgba(11,15,13,0.06), 0 12px 32px -12px rgba(11,15,13,0.30)',
  },
  tab: { flex: 1, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  active: { backgroundColor: 'rgba(11,15,13,0.07)' },
});
