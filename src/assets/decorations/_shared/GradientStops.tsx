import type { GradientStop } from "./types";

const GradientStops = ({ stops }: { stops: GradientStop[] }) =>
  stops.map((stop, index) => (
    <stop key={index} offset={stop.offset} stopColor={stop.color} stopOpacity={stop.opacity ?? 1} />
  ));

export default GradientStops;
