export const colors = {
  ink: '#0B0F0D',
  inkSoft: '#3B413E',
  muted: '#4F5754',
  faint: '#8A918E',
  surface: '#FFFFFF',
  surfaceAlt: '#F6F6F4',
  surfaceSunken: '#EEEEEB',
  line: 'rgba(11,15,13,0.08)',
  lineStrong: 'rgba(11,15,13,0.16)',
  brand: '#0E9F6E',
  brandDark: '#067A52',
  brandTint: '#E3F5EE',
  danger: '#B42318',
  dangerTint: '#FDECEC',
  accent: '#7C5CE0',
  transfer: '#2448A8',
  overlay: 'rgba(11,15,13,0.4)',
  /** Placeholder blocks while content loads. Translucent, so it reads on white and on gray cards alike. */
  skeleton: 'rgba(11,15,13,0.1)',
} as const;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radii = {
  sm: 10,
  md: 14,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
} as const;

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  displayMedium: 'PlusJakartaSans_500Medium',
  displaySemibold: 'PlusJakartaSans_600SemiBold',
  displayBold: 'PlusJakartaSans_700Bold',
  displayExtraBold: 'PlusJakartaSans_800ExtraBold',
} as const;

export const typography = {
  display: { fontFamily: fonts.displayBold, fontSize: 48, lineHeight: 52, letterSpacing: -2.2 },
  hero: { fontFamily: fonts.displayBold, fontSize: 38, lineHeight: 42, letterSpacing: -1.5 },
  title: { fontFamily: fonts.displayBold, fontSize: 28, lineHeight: 34, letterSpacing: -0.8 },
  heading: { fontFamily: fonts.displaySemibold, fontSize: 20, lineHeight: 26, letterSpacing: -0.4 },
  amount: { fontFamily: fonts.displaySemibold, fontSize: 15, lineHeight: 20 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 20 },
  bodyStrong: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 20 },
  callout: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18 },
  footnote: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 17 },
  overline: { fontFamily: fonts.semibold, fontSize: 11, lineHeight: 14, letterSpacing: 0.66 },
} as const;

export type TypographyVariant = keyof typeof typography;

export const touchTarget = 44;
