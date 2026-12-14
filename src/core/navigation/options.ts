import type { ComponentProps } from 'react';
import type { Stack } from 'expo-router';
import { Platform } from 'react-native';

import { colors, fonts } from '@/design';

type StackOptions = Exclude<NonNullable<ComponentProps<typeof Stack>['screenOptions']>, (...args: never[]) => unknown>;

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

export const sheetOptions: StackOptions = {
  presentation: 'formSheet',
  sheetAllowedDetents: [0.94],
  sheetGrabberVisible: true,
  sheetCornerRadius: 24,
};

export const fittedSheetOptions: StackOptions = { ...sheetOptions, sheetAllowedDetents: 'fitToContents' };
