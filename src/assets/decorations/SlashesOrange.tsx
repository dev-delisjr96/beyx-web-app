import DecoSvg from "./_shared/DecoSvg";
import GradientStops from "./_shared/GradientStops";
import { SLASHES_ORANGE_STOPS } from "./_shared/presets";
import type { DecoBaseProps, GradientStop } from "./_shared/types";
import { useDecoId } from "./_shared/useDecoId";

export interface SlashesOrangeProps extends DecoBaseProps {
  // numero di slash (Figma: 3)
  count?: number;
  // stops del gradiente di ogni slash
  stops?: GradientStop[];
  // scorciatoia: colore pieno al posto del gradiente
  color?: string;
}

const SLASH_W = 9;
const STEP = 9.5;
const H = 10;

// Figma: Deco/Slashes Orange — 28×10
const SlashesOrange = ({ count = 3, stops = SLASHES_ORANGE_STOPS, color, ...props }: SlashesOrangeProps) => {
  const id = useDecoId("slashes");
  const total = Math.max(1, Math.round(count));
  const width = SLASH_W + STEP * (total - 1);
  const offsets = Array.from({ length: total }, (_, i) => i * STEP);

  return (
    <DecoSvg viewBox={`0 0 ${width} ${H}`} defaultWidth={width} defaultHeight={H} {...props}>
      {offsets.map((x, i) => (
        <path
          key={i}
          d={`M${x + 4} 0H${x + 9}L${x + 5} ${H}H${x}L${x + 4} 0Z`}
          fill={color ?? `url(#${id}-${i})`}
        />
      ))}
      {!color && (
        <defs>
          {offsets.map((x, i) => (
            <linearGradient
              key={i}
              id={`${id}-${i}`}
              x1={x}
              y1={0}
              x2={x + 9.94475}
              y2={8.95028}
              gradientUnits="userSpaceOnUse"
            >
              <GradientStops stops={stops} />
            </linearGradient>
          ))}
        </defs>
      )}
    </DecoSvg>
  );
};

export default SlashesOrange;
