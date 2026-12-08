import { FLARE_ORANGE_STOPS, ORANGE_GLOW } from "./_shared/presets";
import FlareLine, { type FlareLineProps } from "./FlareLine";

// Figma: Deco/Flare Line Orange — 320×2, glow #FF970C 28% blur 8.
// Passando `color`/`coreColor` il gradiente viene rigenerato da quei colori.
const FlareLineOrange = (props: FlareLineProps) => {
  const custom = props.color !== undefined || props.coreColor !== undefined;
  return (
    <FlareLine
      stops={custom ? undefined : FLARE_ORANGE_STOPS}
      glowColor={props.color ?? ORANGE_GLOW.color}
      glowOpacity={ORANGE_GLOW.opacity}
      {...props}
    />
  );
};

export default FlareLineOrange;
