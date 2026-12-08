import DecoSvg from "./_shared/DecoSvg";
import type { DecoBaseProps } from "./_shared/types";
import { useDecoId } from "./_shared/useDecoId";

export interface CardShineProps extends DecoBaseProps {
  color?: string;
  // opacità al centro delle bande (ai bordi è sempre 0)
  peakOpacity?: number;
  // opacità della banda sottile secondaria
  secondaryOpacity?: number;
}

// Figma: Deco/Card Shine — 100×100
const CardShine = ({
  color = "#65C8FF",
  peakOpacity = 0.07,
  secondaryOpacity = 0.6,
  ...props
}: CardShineProps) => {
  const id = useDecoId("card-shine");

  const stops = (
    <>
      <stop stopColor={color} stopOpacity={0} />
      <stop offset={0.5} stopColor={color} stopOpacity={peakOpacity} />
      <stop offset={1} stopColor={color} stopOpacity={0} />
    </>
  );

  return (
    <DecoSvg viewBox="0 0 100 100" defaultWidth={100} defaultHeight={100} {...props}>
      <path d="M58 0H84L34 100H8L58 0Z" fill={`url(#${id}-a)`} />
      <path opacity={secondaryOpacity} d="M88 0H94L44 100H38L88 0Z" fill={`url(#${id}-b)`} />
      <defs>
        <linearGradient id={`${id}-a`} x1={8} y1={50} x2={84} y2={50} gradientUnits="userSpaceOnUse">
          {stops}
        </linearGradient>
        <linearGradient id={`${id}-b`} x1={38} y1={50} x2={94} y2={50} gradientUnits="userSpaceOnUse">
          {stops}
        </linearGradient>
      </defs>
    </DecoSvg>
  );
};

export default CardShine;
