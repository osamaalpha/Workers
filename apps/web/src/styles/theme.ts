// src/styles/theme.ts

export type Theme = {
  colors: {
    bg: string;
    panel: string;
    border: string;
    text: string;
    muted: string;
    primary: string;
    success: string;
    danger: string;
    warning: string;
    info: string;
    inputBg?: string;
  };
  fonts: {
    body: string;
    mono: string;
  };
  radii: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    pill: number;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
  };
  space: number[]; // [0,4,8,12,16,...]
  z: {
    header: number;
    modal: number;
    toast: number;
  };
  bp: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  media: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
};

// ---- Dark (default) ----
const dark: Theme = {
  colors: {
    bg: '#0B0F14',
    panel: '#0F141A',
    border: '#1E2632',
    text: '#E7ECF3',
    muted: '#9AA7B5',
    primary: '#6366F1', // indigo-500
    success: '#10B981',
    danger: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
    inputBg: '#10151C',
  },
  fonts: {
    body: `'Inter', system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`,
    mono: `'SFMono-Regular', Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`,
  },
  radii: { xs: 6, sm: 8, md: 12, lg: 16, pill: 999 },
  shadows: {
    sm: '0 2px 8px rgba(0,0,0,.20)',
    md: '0 8px 24px rgba(0,0,0,.24)',
    lg: '0 14px 40px rgba(0,0,0,.28)',
  },
  space: [0, 4, 8, 12, 16, 20, 24, 32, 40],
  z: { header: 100, modal: 900, toast: 1000 },
  bp: { sm: 480, md: 768, lg: 1024, xl: 1280 },
  media: {
    sm: '@media (min-width: 480px)',
    md: '@media (min-width: 768px)',
    lg: '@media (min-width: 1024px)',
    xl: '@media (min-width: 1280px)',
  },
};

// ---- Light (optional) ----
const light: Theme = {
  ...dark,
  colors: {
    ...dark.colors,
    bg: '#F7F9FC',
    panel: '#FFFFFF',
    border: '#E5EAF1',
    text: '#0B1220',
    muted: '#5B6877',
    inputBg: '#FFFFFF',
  },
};

export const theme = dark;
export const themes = { dark, light };
