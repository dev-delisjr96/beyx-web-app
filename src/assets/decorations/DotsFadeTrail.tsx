import DecoSvg from "./_shared/DecoSvg";
import { DOTS_FADE_OPACITIES } from "./_shared/presets";
import type { DecoBaseProps } from "./_shared/types";

export interface DotsFadeTrailProps extends DecoBaseProps {
  color?: string;
  rows?: number;
  cols?: number;
  radius?: number;
  gapX?: number;
  gapY?: number;
  // opacità per colonna (da sinistra a destra). Se le colonne cambiano e non viene
  // passato, si genera una dissolvenza lineare tra la prima e l'ultima opacità Figma.
  opacities?: number[];
}

const PAD_START = 8;
const PAD_END_X = 8.8;
const PAD_END_Y = 9.6;

const fadeOpacities = (cols: number) => {
  if (cols === DOTS_FADE_OPACITIES.length) return DOTS_FADE_OPACITIES;
  const from = DOTS_FADE_OPACITIES[0];
  const to = DOTS_FADE_OPACITIES[DOTS_FADE_OPACITIES.length - 1];
  return Array.from({ length: cols }, (_, i) => (cols === 1 ? from : from + ((to - from) * i) / (cols - 1)));
};

// Figma: Deco/dots_fade_trail — 108×44.8 (griglia 13×5)
const DotsFadeTrail = ({
  color = "#A5DBFF",
  rows = 5,
  cols = 13,
  radius = 0.54,
  gapX = 7.6,
  gapY = 6.8,
  opacities,
  ...props
}: DotsFadeTrailProps) => {
  const width = PAD_START + gapX * (cols - 1) + PAD_END_X;
  const height = PAD_START + gapY * (rows - 1) + PAD_END_Y;
  const columnOpacities = opacities ?? fadeOpacities(cols);

  return (
    <DecoSvg viewBox={`0 0 ${width} ${height}`} defaultWidth={width} defaultHeight={height} {...props}>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={PAD_START + gapX * c}
            cy={PAD_START + gapY * r}
            r={radius}
            fill={color}
            opacity={columnOpacities[c] ?? columnOpacities[columnOpacities.length - 1]}
          />
        )),
      )}
    </DecoSvg>
  );
};

export default DotsFadeTrail;
