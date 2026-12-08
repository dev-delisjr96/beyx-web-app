import DecoSvg from "./_shared/DecoSvg";
import GlowFilter from "./_shared/GlowFilter";
import GradientStops from "./_shared/GradientStops";
import type { DecoBaseProps, DecoGlowProps, GradientStop } from "./_shared/types";
import { useDecoId } from "./_shared/useDecoId";

export interface FlareLineProps extends DecoBaseProps, DecoGlowProps {
  // colore principale della linea (scorciatoia: genera i gradient stops)
  color?: string;
  // colore del punto luce centrale
  coreColor?: string;
  // stops completi del gradiente: se presenti ignorano color/coreColor
  stops?: GradientStop[];
}

const W = 320;
const H = 2;

const buildStops = (color: string, coreColor: string): GradientStop[] => [
  { offset: 0, color, opacity: 0 },
  { offset: 0.35, color },
  { offset: 0.5, color: coreColor },
  { offset: 0.65, color },
  { offset: 1, color, opacity: 0 },
];

// Base comune di Deco/Flare Line Orange e Deco/Flare Line Ice — 320×2.
// preserveAspectRatio="none": la linea si allunga liberamente con `width`.
const FlareLine = ({
  color = "#FFB026",
  coreColor = "#FFFFFF",
  stops,
  glow = true,
  glowColor = color,
  glowOpacity = 0.28,
  glowBlur = 4,
  preserveAspectRatio = "none",
  ...props
}: FlareLineProps) => {
  const id = useDecoId("flare-line");

  return (
    <DecoSvg
      viewBox={`0 0 ${W} ${H}`}
      defaultWidth={W}
      defaultHeight={H}
      preserveAspectRatio={preserveAspectRatio}
      {...props}
    >
      <rect
        width={W}
        height={H}
        fill={`url(#${id}-fill)`}
        filter={glow ? `url(#${id}-glow)` : undefined}
      />
      <defs>
        {glow && (
          <GlowFilter
            id={`${id}-glow`}
            color={glowColor}
            opacity={glowOpacity}
            blur={glowBlur}
            x={0}
            y={0}
            width={W}
            height={H}
          />
        )}
        <linearGradient id={`${id}-fill`} x1={0} y1={H / 2} x2={W} y2={H / 2} gradientUnits="userSpaceOnUse">
          <GradientStops stops={stops ?? buildStops(color, coreColor)} />
        </linearGradient>
      </defs>
    </DecoSvg>
  );
};

export default FlareLine;
