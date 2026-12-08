// =============================================================================
// COLORS — token colore per TS/JS (canvas, SVG, inline style, grafici…).
//
// Fonte di verità: variabili Figma "BeyX UI" (collezioni Dark e Light).
// Stessi token di `_colors.scss`: il test `colors.test.ts` verifica che le CSS
// custom properties emesse da SCSS coincidano con `cssVariables()` di questo file.
//
// Nei componenti React preferire `cssVar.*` (segue il tema attivo); usare
// `palette.dark|light.*` solo quando serve il valore letterale (es. canvas).
// =============================================================================

export type ThemeName = "dark" | "light";

const rgba = (hex: string, alpha: number) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

const statusSet = (base: string, text: string, solid: string, bgAlpha: number, borderAlpha: number) =>
  ({
    base,
    text,
    solid,
    "on-solid": "#FFFFFF",
    background: rgba(base, bgAlpha),
    border: text,
    "border-soft": rgba(base, borderAlpha),
  }) as const;

// Scala blu assoluta: identica nei due temi.
const blue = {
  50: "#E5F1FF",
  100: "#C9E1FF",
  200: "#A4CEFF",
  300: "#8BC3FF",
  400: "#6CABFF",
  500: "#2B69EC",
  600: "#1D4ED8",
  700: "#1E40AF",
  800: "#1E3A8A",
  900: "#172C54",
  950: "#101E31",
} as const;

// Brand BeyX: identico nei due temi.
const brand = {
  orange: "#FF970C",
  "orange-glow": "#FFB026",
  ice: "#E1F4FF",
  cyan: "#65C8FF",
  blue: "#3A91D0",
  navy: "#0A2037",
  "glow-orange": rgba("#FF970C", 0.28),
  "glow-blue": rgba("#3A91D0", 0.22),
} as const;

const action = {
  primary: {
    background: blue[500],
    foreground: "#FFFFFF",
    hover: blue[600],
    pressed: blue[700],
  },
} as const;

const dark = {
  foundation: {
    deep: "#060A10",
    base: "#080D14",
    raised: "#0D1520",
    surface: "#101E31",
    "surface-hover": "#16273B",
    "glass-tint": "#234973",
  },
  blue,
  text: {
    primary: "#F5F9FF",
    secondary: "#D5E1F0",
    tertiary: "#B7C8DF",
    muted: "#ABC0DD",
    interactive: blue[300],
  },
  status: {
    success: statusSet("#22C55E", "#86E6AF", "#15803D", 0.12, 0.3),
    warning: statusSet("#F59E0B", "#FCD281", "#92400E", 0.12, 0.3),
    error: statusSet("#F05266", "#FFA0AD", "#B4233C", 0.12, 0.3),
    info: statusSet("#38BDF8", "#91DFFF", "#075985", 0.12, 0.3),
    neutral: statusSet("#94A3B8", "#D2DCE9", "#475569", 0.12, 0.25),
  },
  glass: {
    subtle: rgba("#234973", 0.12),
    default: rgba("#234973", 0.23),
    elevated: rgba("#234973", 0.34),
  },
  "glass-readable": {
    subtle: "#101B2A",
    default: "#122133",
    elevated: "#14273C",
  },
  border: {
    subtle: rgba("#7DB5FF", 0.12),
    decorative: rgba("#7DB5FF", 0.22),
    default: rgba("#7DB5FF", 0.75),
    highlight: rgba("#7DB5FF", 0.82),
  },
  accent: {
    violet: "#C4B5FD",
    cyan: "#22D3EE",
    teal: "#2DD4BF",
    pink: "#F9A8D4",
    orange: "#FDBA74",
    indigo: "#A5B4FC",
  },
  "accent-on": {
    violet: "#060A10",
    cyan: "#060A10",
    teal: "#060A10",
    pink: "#060A10",
    orange: "#060A10",
    indigo: "#060A10",
  },
  action,
  focus: { ring: blue[300], contrast: "#060A10" },
  overlay: { scrim: rgba("#02060C", 0.72) },
  brand,
} as const;

const light = {
  foundation: {
    deep: "#E9EEF5",
    base: "#F0F4F9",
    raised: "#F7F9FC",
    surface: "#FFFFFF",
    "surface-hover": "#EDF3FB",
    "glass-tint": "#FFFFFF",
  },
  blue,
  text: {
    primary: "#0B1526",
    secondary: "#2A3A52",
    tertiary: "#4A5D78",
    muted: "#52657D",
    interactive: blue[700],
  },
  status: {
    success: statusSet("#15803D", "#166534", "#15803D", 0.1, 0.3),
    warning: statusSet("#B45309", "#92400E", "#B45309", 0.1, 0.35),
    error: statusSet("#D93A50", "#A3162B", "#B4233C", 0.1, 0.3),
    info: statusSet("#0284C7", "#075985", "#075985", 0.1, 0.3),
    neutral: statusSet("#64748B", "#334155", "#475569", 0.1, 0.25),
  },
  glass: {
    subtle: rgba("#FFFFFF", 0.45),
    default: rgba("#FFFFFF", 0.65),
    elevated: rgba("#FFFFFF", 0.82),
    reflection: rgba("#FFFFFF", 0.9),
  },
  "glass-readable": {
    subtle: "#F3F6F9",
    default: "#F7F9FB",
    elevated: "#FBFCFD",
  },
  border: {
    subtle: rgba(blue[900], 0.08),
    decorative: rgba(blue[900], 0.14),
    default: rgba(blue[900], 0.55),
    highlight: rgba(blue[600], 0.75),
  },
  accent: {
    violet: "#6D45DA",
    cyan: "#0E7490",
    teal: "#0F766E",
    pink: "#BE185D",
    orange: "#B93809",
    indigo: "#4F46E5",
  },
  "accent-on": {
    violet: "#FFFFFF",
    cyan: "#FFFFFF",
    teal: "#FFFFFF",
    pink: "#FFFFFF",
    orange: "#FFFFFF",
    indigo: "#FFFFFF",
  },
  action,
  focus: { ring: blue[600], contrast: "#FFFFFF" },
  overlay: { scrim: rgba("#080D14", 0.4) },
  shadow: {
    sm: rgba(blue[950], 0.06),
    md: rgba(blue[950], 0.08),
    lg: rgba(blue[950], 0.12),
  },
  brand,
} as const;

export const palette = { dark, light } as const;

export type Palette = typeof palette;
export type DarkPalette = typeof dark;
export type LightPalette = typeof light;
export type BrandColor = keyof typeof brand;
export type StatusName = keyof typeof dark.status;
export type AccentName = keyof typeof dark.accent;

// -----------------------------------------------------------------------------
// CSS custom properties — stessi nomi emessi da `color-custom-properties()`.
// -----------------------------------------------------------------------------

type Tokens = Record<string, string | Record<string, string | Record<string, string>>>;

const flatten = (prefix: string, group: Record<string, unknown>, out: Record<string, string>) => {
  for (const [key, value] of Object.entries(group)) {
    if (typeof value === "string") out[`--${prefix}${key}`] = value;
    else flatten(`${prefix}${key}-`, value as Record<string, unknown>, out);
  }
};

// Mappa piatta `--nome-variabile → valore` per un tema.
export const cssVariables = (theme: ThemeName): Record<string, string> => {
  const t = palette[theme] as unknown as Tokens;
  const out: Record<string, string> = {};
  const g = (name: string) => t[name] as Record<string, string>;

  flatten("", g("foundation"), out);
  flatten("blue-", g("blue"), out);
  flatten("text-", g("text"), out);
  flatten("status-", g("status"), out);
  const { reflection, ...glass } = g("glass");
  flatten("glass-", glass, out);
  flatten("glass-readable-", g("glass-readable"), out);
  if (reflection) out["--glass-reflection"] = reflection;
  flatten("border-", g("border"), out);
  flatten("accent-", g("accent"), out);
  for (const [name, value] of Object.entries(g("accent-on"))) out[`--accent-${name}-foreground`] = value;
  flatten("action-", g("action"), out);
  out["--focus-ring"] = g("focus").ring;
  out["--focus-ring-contrast"] = g("focus").contrast;
  out["--overlay-scrim"] = g("overlay").scrim;
  if (t.shadow) for (const [name, value] of Object.entries(g("shadow"))) out[`--shadow-${name}-color`] = value;
  flatten("brand-", g("brand"), out);

  return out;
};

// `var(--…)` per ogni token: stessa forma di `palette.dark`, segue il tema attivo.
//   style={{ color: cssVar.text.primary, background: cssVar.brand["glow-orange"] }}
const v = (name: string) => `var(--${name})`;
const mapVars = <T extends Record<string, unknown>>(obj: T, name: (key: string) => string) =>
  Object.fromEntries(Object.keys(obj).map((k) => [k, v(name(k))])) as { [K in keyof T]: string };

export const cssVar = {
  foundation: mapVars(dark.foundation, (k) => k),
  blue: mapVars(blue, (k) => `blue-${k}`),
  text: mapVars(dark.text, (k) => `text-${k}`),
  status: Object.fromEntries(
    Object.entries(dark.status).map(([name, set]) => [name, mapVars(set, (k) => `status-${name}-${k}`)]),
  ) as { [S in StatusName]: { [K in keyof DarkPalette["status"][S]]: string } },
  glass: { ...mapVars(dark.glass, (k) => `glass-${k}`), reflection: v("glass-reflection") },
  "glass-readable": mapVars(dark["glass-readable"], (k) => `glass-readable-${k}`),
  border: mapVars(dark.border, (k) => `border-${k}`),
  accent: mapVars(dark.accent, (k) => `accent-${k}`),
  "accent-on": mapVars(dark["accent-on"], (k) => `accent-${k}-foreground`),
  action: { primary: mapVars(action.primary, (k) => `action-primary-${k}`) },
  focus: { ring: v("focus-ring"), contrast: v("focus-ring-contrast") },
  overlay: { scrim: v("overlay-scrim") },
  shadow: mapVars(light.shadow, (k) => `shadow-${k}-color`),
  brand: mapVars(brand, (k) => `brand-${k}`),
} as const;
