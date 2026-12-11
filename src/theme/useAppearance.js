import { useMockData } from '../data/MockDataContext';
import { lightTheme, darkTheme } from './colors';

// Shared appearance: every consumer rerenders when the context changes.
export default function useAppearance() {
  const { themeMode, accentColor, fontSize } = useMockData();
  const dark = themeMode === 'dark';
  const base = dark ? darkTheme : lightTheme;
  return {
    dark, fontSize, accentColor,
    theme: {
      ...base,
      primary: accentColor,
      primaryDark: accentColor,
      unreadBadge: accentColor,
      surface: dark ? '#233242' : '#F0F0F0',
      placeholder: dark ? '#354555' : '#D9D9D9',
      textSecondary: dark ? '#A9BAC9' : base.textSecondary,
    },
  };
}
