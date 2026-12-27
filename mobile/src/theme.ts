import { MD3LightTheme } from 'react-native-paper';

export const palette = {
  forest: '#0a2e1f', moss: '#14532d', leaf: '#16a34a', sprout: '#4ade80',
  mint: '#dcfce7', chalk: '#f2f7ee', ink: '#0f2a1d', muted: '#5f7568',
  line: '#d9e8dc', saffron: '#f59e0b', violet: '#7c3aed', sky: '#0284c7',
  coral: '#f97316', rose: '#e11d48',
};
export const topicColors = [palette.leaf, palette.sky, palette.violet, palette.coral, palette.rose, palette.saffron];
export const topicSoft = ['#dcfce7', '#e0f2fe', '#ede9fe', '#ffedd5', '#ffe4e6', '#fef3c7'];
export const topicIcons = ['chart-pie', 'decimal', 'percent', 'function-variant', 'scale-balance', 'calculator-variant'] as const;

export const theme = {
  ...MD3LightTheme,
  roundness: 4,
  colors: {
    ...MD3LightTheme.colors,
    primary: palette.leaf, onPrimary: '#ffffff',
    primaryContainer: palette.mint, onPrimaryContainer: palette.forest,
    secondary: palette.violet, secondaryContainer: '#ede9fe', onSecondaryContainer: '#4c1d95',
    tertiary: palette.saffron, tertiaryContainer: '#fef3c7',
    background: palette.chalk, surface: '#ffffff', surfaceVariant: '#eef6ee',
    outline: palette.line, outlineVariant: '#e6f0e6',
    error: '#dc2626', errorContainer: '#fee2e2',
  },
};
