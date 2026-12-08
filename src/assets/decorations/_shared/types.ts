import type { SVGProps } from "react";

export type DecoSize = number | string;

// Stop di un gradiente: offset 0..1, opacity opzionale (default 1).
export interface GradientStop {
  offset: number;
  color: string;
  opacity?: number;
}

// Trasformazioni e dimensioni comuni a tutte le decorazioni.
// Se si passa solo `width` (o solo `height`) l'altra misura segue il ratio del design Figma.
export interface DecoTransformProps {
  width?: DecoSize;
  height?: DecoSize;
  // scala uniforme (CSS transform), non altera il box di layout
  scale?: number;
  // rotazione in gradi
  rotate?: number;
  flipX?: boolean;
  flipY?: boolean;
  opacity?: number;
  transformOrigin?: string;
  // se presente la decorazione diventa role="img" con <title>, altrimenti aria-hidden
  title?: string;
}

// Glow (drop shadow con offset 0) come negli effetti Figma.
export interface DecoGlowProps {
  glow?: boolean;
  glowColor?: string;
  glowOpacity?: number;
  // stdDeviation del blur (Figma: blur 8 => stdDeviation 4)
  glowBlur?: number;
}

type OmittedSvgProps =
  | "width"
  | "height"
  | "opacity"
  | "scale"
  | "rotate"
  | "transformOrigin"
  | "ref"
  | "children"
  | "viewBox";

export type DecoBaseProps = DecoTransformProps & Omit<SVGProps<SVGSVGElement>, OmittedSvgProps>;
