export const COLORS = {
  bg: '#030712',
  bgElevated: '#0f172a',
  border: '#1e293b',
  borderHover: '#334155',
  fg: '#f1f5f9',
  fgMuted: '#94a3b8',
  accent: '#6366f1',
  accentHover: '#4f46e5',
  success: '#22c55e',
  error: '#ef4444',
  warning: '#f59e0b',
} as const;

export const SPACING = {
  space1: '4px',
  space2: '8px',
  space3: '12px',
  space4: '16px',
  space5: '24px',
  space6: '32px',
  space8: '48px',
  space10: '64px',
} as const;

export const TYPE_SCALE = {
  fontSans: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif",
  fontMono: "'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace",
  base: 'clamp(0.875rem, 0.875rem + 0vw, 1rem)',
  h2: '1.125rem',
  h1: '1.5rem',
  lineHeightBody: 1.6,
  lineHeightHeading: 1.2,
} as const;
