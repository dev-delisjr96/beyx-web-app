import DecoSvg from "./_shared/DecoSvg";
import GlowFilter from "./_shared/GlowFilter";
import GradientStops from "./_shared/GradientStops";
import { FLARE_ORANGE_STOPS, ORANGE_GLOW } from "./_shared/presets";
import type { DecoBaseProps, DecoGlowProps, GradientStop } from "./_shared/types";
import { useDecoId } from "./_shared/useDecoId";

export interface CornerGlintProps extends DecoBaseProps, DecoGlowProps {
  // colore del bordo ad angolo
  lineColor?: string;
  lineWidth?: number;
  // stops del riflesso sul lato superiore
  glintStops?: GradientStop[];
  glintWidth?: number;
  showGlint?: boolean;
}

const W = 60;
const H = 40;

// Figma: Deco/Corner Glint — 60×40
const CornerGlint = ({
  lineColor = "#70BAEE",
  lineWidth = 1.2,
  glintStops = FLARE_ORANGE_STOPS,
  glintWidth = 2,
  showGlint = true,
  glow = true,
  glowColor = ORANGE_GLOW.color,
  glowOpacity = ORANGE_GLOW.opacity,
  glowBlur = 4,
  ...props
}: CornerGlintProps) => {
  const id = useDecoId("corner-glint");

  return (
    <DecoSvg viewBox={`0 0 ${W} ${H}`} defaultWidth={W} defaultHeight={H} {...props}>
      <path d="M1 40V12C1 4.66667 4.66667 1 12 1H60" stroke={lineColor} strokeWidth={lineWidth} />
      {showGlint && (
        <>
          <path
            d="M16 1H40"
            stroke={`url(#${id}-glint)`}
            strokeWidth={glintWidth}
            strokeLinecap="round"
            filter={glow ? `url(#${id}-glow)` : undefined}
          />
          <defs>
            {glow && (
              <GlowFilter
                id={`${id}-glow`}
                color={glowColor}
                opacity={glowOpacity}
                blur={glowBlur}
                x={16 - glintWidth / 2}
                y={1 - glintWidth / 2}
                width={24 + glintWidth}
                height={glintWidth}
              />
            )}
            <linearGradient id={`${id}-glint`} x1={16} y1={1.5} x2={40} y2={1.5} gradientUnits="userSpaceOnUse">
              <GradientStops stops={glintStops} />
            </linearGradient>
          </defs>
        </>
      )}
    </DecoSvg>
  );
};

export default CornerGlint;
