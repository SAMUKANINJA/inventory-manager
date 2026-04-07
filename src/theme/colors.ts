/**
 * Color Palette - Design System
 */
export const colors = {
  // Primary Colors
  primary: '#0052CC',
  primaryLight: '#E6F0FF',
  primaryDark: '#0052CC',
  primaryGradient: ['#0066FF', '#0052CC'],

  // Status Colors
  success: '#00B368',
  successLight: '#E6F9F0',
  successDark: '#008C4D',

  error: '#FF3B30',
  errorLight: '#FFE6E6',
  errorDark: '#CC2E25',

  warning: '#FF9500',
  warningLight: '#FFF4E6',
  warningDark: '#CC7700',

  info: '#00A8E8',
  infoLight: '#E6F7FF',
  infoDark: '#0086B8',

  // Neutral Colors
  white: '#FFFFFF',
  black: '#000000',

  gray50: '#FAFAFA',
  gray100: '#F5F5F5',
  gray200: '#EEEEEE',
  gray300: '#E0E0E0',
  gray400: '#BDBDBD',
  gray500: '#9E9E9E',
  gray600: '#757575',
  gray700: '#616161',
  gray800: '#424242',
  gray900: '#212121',

  // Semantic
  background: '#FAFAFA',
  surface: '#FFFFFF',
  border: '#EEEEEE',
  divider: '#F0F0F0',

  // Text
  textPrimary: '#212121',
  textSecondary: '#666666',
  textTertiary: '#999999',
  textDisabled: '#BDBDBD',
  textInverse: '#FFFFFF',

  // Stock Status
  inStock: '#00B368',
  outOfStock: '#FF3B30',
  lowStock: '#FF9500',
};

export type ColorKey = keyof typeof colors;
