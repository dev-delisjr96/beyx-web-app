import DecoSvg from "./_shared/DecoSvg";
import GradientStops from "./_shared/GradientStops";
import { X_DARK_NEGATIVE_STOPS } from "./_shared/presets";
import type { DecoBaseProps, GradientStop } from "./_shared/types";
import { useDecoId } from "./_shared/useDecoId";

export interface XDarkNegativeProps extends DecoBaseProps {
  stops?: GradientStop[];
  // scorciatoia: colore pieno al posto del gradiente
  color?: string;
  // opacità di ciascuna delle due barre (Figma: 0.5)
  barOpacity?: number;
}

const W = 225;
const H = 193.75;

// Figma: Deco/x_dark_negative — 225×193.75
const XDarkNegative = ({ stops = X_DARK_NEGATIVE_STOPS, color, barOpacity = 0.5, ...props }: XDarkNegativeProps) => {
  const id = useDecoId("x-dark");
  const fill = color ?? `url(#${id}-fill)`;

  return (
    <DecoSvg viewBox={`0 0 ${W} ${H}`} defaultWidth={W} defaultHeight={H} {...props}>
      <path opacity={barOpacity} d="M21.25 16.25H67.5L205 178.75H156.25L21.25 16.25Z" fill={fill} />
      <path opacity={barOpacity} d="M158.75 16.25H205L67.5 178.75H21.25L158.75 16.25Z" fill={fill} />
      {!color && (
        <defs>
          <linearGradient
            id={`${id}-fill`}
            x1={21.25}
            y1={16.25}
            x2={182.53}
            y2={198.621}
            gradientUnits="userSpaceOnUse"
          >
            <GradientStops stops={stops} />
          </linearGradient>
        </defs>
      )}
    </DecoSvg>
  );
};

export default XDarkNegative;
