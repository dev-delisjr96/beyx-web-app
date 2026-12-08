import { FLARE_ICE_STOPS, ICE_GLOW } from "./_shared/presets";
import FlareLine, { type FlareLineProps } from "./FlareLine";

// Figma: Deco/Flare Line Ice — 320×2, glow #3A91D0 22% blur 8.
// Passando `color`/`coreColor` il gradiente viene rigenerato da quei colori.
const FlareLineIce = (props: FlareLineProps) => {
  const custom = props.color !== undefined || props.coreColor !== undefined;
  return (
    <FlareLine
      stops={custom ? undefined : FLARE_ICE_STOPS}
      glowColor={props.color ?? ICE_GLOW.color}
      glowOpacity={ICE_GLOW.opacity}
      {...props}
    />
  );
};

export default FlareLineIce;
