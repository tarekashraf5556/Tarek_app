import { useColorScheme } from 'react-native';

/**
 * Tariq brand palette — dark navy surfaces with a gold ring and teal operators,
 * matching the Tariq calculator identity.
 */
const palette = {
  light: {
    primary: '#B9822A',
    onPrimary: '#1A1206',
    background: '#0D1117',
    card: '#161E2A',
    text: '#EEF3F9',
    muted: '#8B9BB0',
    border: '#26313F',
    danger: '#E2604F',
    gold: '#E8B04B',
    goldSoft: '#F5CD7A',
    teal: '#2FB8A6',
    key: '#1C2634',
    keyPressed: '#22303F',
    display: '#0B1017',
  },
  dark: {
    primary: '#E8B04B',
    onPrimary: '#1A1206',
    background: '#0D1117',
    card: '#161E2A',
    text: '#EEF3F9',
    muted: '#8B9BB0',
    border: '#26313F',
    danger: '#E2604F',
    gold: '#E8B04B',
    goldSoft: '#F5CD7A',
    teal: '#2FB8A6',
    key: '#1C2634',
    keyPressed: '#22303F',
    display: '#0B1017',
  },
};

export type Colors = typeof palette.light;

export function useColors(): Colors {
  // The Tariq calculator is intentionally dark in both schemes.
  return useColorScheme() === 'light' ? palette.light : palette.dark;
}

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
