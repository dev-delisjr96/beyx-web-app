import { ORANGE_GLOW } from "./_shared/presets";
import Streak, { type StreakProps } from "./Streak";

// Figma: Deco/Streak Orange — 60×48, linea #FF9D12, glow #FF970C 28% blur 8
const StreakOrange = (props: StreakProps) => (
  <Streak
    color="#FF9D12"
    glowColor={props.color ?? ORANGE_GLOW.color}
    glowOpacity={ORANGE_GLOW.opacity}
    {...props}
  />
);

export default StreakOrange;
