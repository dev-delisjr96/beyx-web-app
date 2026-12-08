interface GlowFilterProps {
  id: string;
  color: string;
  opacity: number;
  blur: number;
  // bounding box della forma a cui si applica il glow (coordinate del viewBox)
  x: number;
  y: number;
  width: number;
  height: number;
}

// Equivalente del "Drop shadow" Figma con offset 0: region estesa di 3σ per non tagliare il blur.
const GlowFilter = ({ id, color, opacity, blur, x, y, width, height }: GlowFilterProps) => {
  const pad = blur * 3;
  return (
    <filter
      id={id}
      x={x - pad}
      y={y - pad}
      width={width + pad * 2}
      height={height + pad * 2}
      filterUnits="userSpaceOnUse"
      colorInterpolationFilters="sRGB"
    >
      <feDropShadow dx={0} dy={0} stdDeviation={blur} floodColor={color} floodOpacity={opacity} />
    </filter>
  );
};

export default GlowFilter;
