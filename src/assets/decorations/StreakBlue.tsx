import { ICE_GLOW } from "./_shared/presets";
import Streak, { type StreakProps } from "./Streak";

// Figma: Deco/Streak Blue — 60×48, linea #75C7FF, glow #3A91D0 22% blur 8
const StreakBlue = (props: StreakProps) => (
  <Streak
    color="#75C7FF"
    glowColor={props.color ?? ICE_GLOW.color}
    glowOpacity={ICE_GLOW.opacity}
    {...props}
  />
);

export default StreakBlue;
