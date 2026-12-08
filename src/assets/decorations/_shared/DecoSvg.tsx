import type { CSSProperties, ReactNode } from "react";

import type { DecoBaseProps, DecoSize } from "./types";

interface DecoSvgProps extends DecoBaseProps {
  // viewBox = bounds del componente in Figma (i glow escono dal box grazie a overflow visible)
  viewBox: string;
  defaultWidth: number;
  defaultHeight: number;
  children: ReactNode;
}

const resolveSize = (
  width: DecoSize | undefined,
  height: DecoSize | undefined,
  defaultWidth: number,
  defaultHeight: number,
): [DecoSize | undefined, DecoSize | undefined] => {
  const ratio = defaultWidth / defaultHeight;
  if (width === undefined && height === undefined) return [defaultWidth, defaultHeight];
  if (height === undefined) return [width, typeof width === "number" ? width / ratio : undefined];
  if (width === undefined) return [typeof height === "number" ? height * ratio : undefined, height];
  return [width, height];
};

const DecoSvg = ({
  viewBox,
  defaultWidth,
  defaultHeight,
  width,
  height,
  scale = 1,
  rotate = 0,
  flipX = false,
  flipY = false,
  opacity,
  transformOrigin = "center",
  title,
  style,
  children,
  ...rest
}: DecoSvgProps) => {
  const [w, h] = resolveSize(width, height, defaultWidth, defaultHeight);

  const transforms: string[] = [];
  if (rotate) transforms.push(`rotate(${rotate}deg)`);
  const sx = scale * (flipX ? -1 : 1);
  const sy = scale * (flipY ? -1 : 1);
  if (sx !== 1 || sy !== 1) transforms.push(`scale(${sx}, ${sy})`);

  const svgStyle: CSSProperties = {
    display: "block",
    flexShrink: 0,
    aspectRatio: `${defaultWidth} / ${defaultHeight}`,
    opacity,
    transform: transforms.length ? transforms.join(" ") : undefined,
    transformOrigin,
    pointerEvents: "none",
    ...style,
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={w}
      height={h}
      fill="none"
      overflow="visible"
      focusable="false"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      style={svgStyle}
      {...rest}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
};

export default DecoSvg;
