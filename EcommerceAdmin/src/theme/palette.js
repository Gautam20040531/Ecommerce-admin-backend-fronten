import { alpha } from '@mui/material/styles';

// ----------------------------------------------------------------------

// SETUP COLORS

export const grey = {
  0: '#FFFFFF',
  100: '#FAFAF8', // Warmer off-white background
  200: '#F1F1EB',
  300: '#DFE3E8',
  400: '#C4CDD5',
  500: '#919EAB',
  600: '#637381',
  700: '#454F5B',
  800: '#212B36',
  900: '#161C24',
};

// Organica Primary (Lime Green / Earthy Green)
export const primary = {
  lighter: '#ECFCCB', // lime-100
  light: '#BEF264',   // lime-300
  main: '#65A30D',    // lime-600 (Main brand)
  dark: '#4D7C0F',    // lime-700
  darker: '#3F6212',  // lime-800
  contrastText: '#FFFFFF',
};

// Secondary (Warm Earthy Brown/Orange to compliment green)
export const secondary = {
  lighter: '#FFEDD5', // orange-100
  light: '#FDBA74',   // orange-300
  main: '#EA580C',    // orange-600
  dark: '#C2410C',    // orange-700
  darker: '#7C2D12',  // orange-900
  contrastText: '#FFFFFF',
};

export const info = {
  lighter: '#E0F2FE',
  light: '#7DD3FC',
  main: '#0284C7',
  dark: '#0369A1',
  darker: '#0C4A6E',
  contrastText: '#FFFFFF',
};

export const success = {
  lighter: '#D1FAE5',
  light: '#6EE7B7',
  main: '#10B981', // emerald-500
  dark: '#047857',
  darker: '#064E3B',
  contrastText: '#FFFFFF',
};

export const warning = {
  lighter: '#FEF3C7',
  light: '#FCD34D',
  main: '#F59E0B',
  dark: '#B45309',
  darker: '#78350F',
  contrastText: grey[800],
};

export const error = {
  lighter: '#FEE2E2',
  light: '#FCA5A5',
  main: '#EF4444',
  dark: '#B91C1C',
  darker: '#7F1D1D',
  contrastText: '#FFFFFF',
};

export const common = {
  black: '#000000',
  white: '#FFFFFF',
};

export const action = {
  hover: alpha(grey[500], 0.08),
  selected: alpha(grey[500], 0.16),
  disabled: alpha(grey[500], 0.8),
  disabledBackground: alpha(grey[500], 0.24),
  focus: alpha(grey[500], 0.24),
  hoverOpacity: 0.08,
  disabledOpacity: 0.48,
};

const base = {
  primary,
  secondary,
  info,
  success,
  warning,
  error,
  grey,
  common,
  divider: alpha(grey[500], 0.2),
  action,
};

// ----------------------------------------------------------------------

export function palette() {
  return {
    ...base,
    mode: 'light',
    text: {
      primary: grey[800],
      secondary: grey[600],
      disabled: grey[500],
    },
    background: {
      paper: '#FFFFFF',
      default: grey[100],
      neutral: grey[200],
    },
    action: {
      ...base.action,
      active: grey[600],
    },
  };
}
