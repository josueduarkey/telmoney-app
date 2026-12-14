import { Tabs } from 'expo-router/js-tabs';
import type { ColorValue } from 'react-native';

import { FloatingTabBar, TAB_BAR_HEIGHT, useTabBarBottom } from '@/core/navigation/FloatingTabBar';
import { BottomSpaceContext, colors, Icon, icons, type IconName } from '@/design';

function TabIcon({ name, color }: { name: IconName; color: ColorValue }) {
  return <Icon name={name} size={24} color={String(color)} />;
}

const tabIcon = (name: IconName) => ({ color }: { color: ColorValue }) => TabIcon({ name, color });

export default function TabsLayout() {
  const bottom = useTabBarBottom();
  return (
    <BottomSpaceContext.Provider value={bottom + TAB_BAR_HEIGHT}>
      <Tabs
        tabBar={(props) => <FloatingTabBar {...props} />}
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.surface } }}
      >
        <Tabs.Screen name="inicio" options={{ title: 'Inicio', tabBarIcon: tabIcon(icons.home) }} />
        <Tabs.Screen name="movimientos" options={{ title: 'Movimientos', tabBarIcon: tabIcon(icons.list) }} />
        <Tabs.Screen name="presupuesto" options={{ title: 'Presupuesto', tabBarIcon: tabIcon(icons.wallet) }} />
        <Tabs.Screen name="perfil" options={{ title: 'Perfil', tabBarIcon: tabIcon(icons.person) }} />
      </Tabs>
    </BottomSpaceContext.Provider>
  );
}
