import type { ComponentProps } from 'react';
import type { Stack } from 'expo-router';
import { Platform } from 'react-native';

import { colors, fonts } from '@/design';

type StackOptions = NonNullable<ComponentProps<typeof Stack>['screenOptions']>;

export const tabStackOptions: StackOptions = {
  headerLargeTitleEnabled: Platform.OS === 'ios',
  headerTransparent: Platform.OS === 'ios',
  headerBlurEffect: 'systemMaterialLight',
  headerShadowVisible: false,
  headerLargeTitleShadowVisible: false,
  headerTintColor: colors.ink,
  headerTitleStyle: { fontFamily: fonts.displaySemibold },
  headerLargeTitleStyle: { fontFamily: fonts.displayBold },
  headerStyle: Platform.OS === 'android' ? { backgroundColor: colors.surface } : undefined,
  contentStyle: { backgroundColor: colors.surface },
};
