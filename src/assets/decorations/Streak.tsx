import DecoSvg from "./_shared/DecoSvg";
import GlowFilter from "./_shared/GlowFilter";
import type { DecoBaseProps, DecoGlowProps } from "./_shared/types";
import { useDecoId } from "./_shared/useDecoId";

export interface StreakProps extends DecoBaseProps, DecoGlowProps {
  // colore della linea e dell'alone
  color?: string;
  strokeWidth?: number;
  // alone radiale al centro
  halo?: boolean;
  haloOpacity?: number;
  haloRadius?: number;
}

const W = 60;
const H = 48;

// Base comune di Deco/Streak Orange e Deco/Streak Blue — 60×48
const Streak = ({
  color = "#FF9D12",
  strokeWidth = 1.5,
  halo = true,
  haloOpacity = 0.7,
  haloRadius = 12,
  glow = true,
  glowColor = color,
  glowOpacity = 0.28,
  glowBlur = 4,
  ...props
}: StreakProps) => {
  const id = useDecoId("streak");

  return (
    <DecoSvg viewBox={`0 0 ${W} ${H}`} defaultWidth={W} defaultHeight={H} {...props}>
      {halo && <circle cx={W / 2} cy={H / 2} r={haloRadius} fill={`url(#${id}-halo)`} />}
      <path
        d="M2 46L58 2"
        stroke={color}
        strokeWidth={strokeWidth}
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
            x={2 - strokeWidth}
            y={2 - strokeWidth}
            width={56 + strokeWidth * 2}
            height={44 + strokeWidth * 2}
          />
        )}
        {halo && (
          <radialGradient
            id={`${id}-halo`}
            cx={0}
            cy={0}
            r={1}
            gradientUnits="userSpaceOnUse"
            gradientTransform={`translate(${W / 2} ${H / 2}) scale(${haloRadius})`}
          >
            <stop stopColor={color} stopOpacity={haloOpacity} />
            <stop offset={1} stopColor={color} stopOpacity={0} />
          </radialGradient>
        )}
      </defs>
    </DecoSvg>
  );
};

export default Streak;
