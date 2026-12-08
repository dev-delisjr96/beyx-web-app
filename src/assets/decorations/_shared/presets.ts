import type { GradientStop } from "./types";

// Valori di default presi 1:1 dalla sezione "BeyX Decorations" del file Figma BeyX UI.

export const ORANGE_GLOW = { color: "#FF970C", opacity: 0.28 } as const;
export const ICE_GLOW = { color: "#3A91D0", opacity: 0.22 } as const;

export const FLARE_ORANGE_STOPS: GradientStop[] = [
  { offset: 0, color: "#FF970C", opacity: 0 },
  { offset: 0.35, color: "#FFB026" },
  { offset: 0.5, color: "#FFF0B0" },
  { offset: 0.65, color: "#FF980C" },
  { offset: 1, color: "#FF970C", opacity: 0 },
];

export const FLARE_ICE_STOPS: GradientStop[] = [
  { offset: 0, color: "#3A91D0", opacity: 0 },
  { offset: 0.36, color: "#59B7FF" },
  { offset: 0.5, color: "#F0FAFF" },
  { offset: 0.66, color: "#5CB9FF" },
  { offset: 1, color: "#3A91D0", opacity: 0 },
];

export const SLASHES_ORANGE_STOPS: GradientStop[] = [
  { offset: 0, color: "#FFE07C" },
  { offset: 0.38, color: "#FF9B11" },
  { offset: 1, color: "#DC6400" },
];

export const X_DARK_NEGATIVE_STOPS: GradientStop[] = [
  { offset: 0, color: "#0D2440" },
  { offset: 0.54, color: "#16456B" },
  { offset: 1, color: "#08182B" },
];

export const DOTS_FADE_OPACITIES = [0.91, 0.82, 0.73, 0.64, 0.56, 0.48, 0.41, 0.34, 0.28, 0.22, 0.17, 0.13, 0.12];
