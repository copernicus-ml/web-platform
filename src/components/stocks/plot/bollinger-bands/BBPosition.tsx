import { bbIDPrefix, positionFeature } from "@stocks/plot/interactions/bollinger-bands";
import type { SubplotProps } from "@/components/stocks/shared";
import { colorPalette, priceColors, svgConfig } from "@/lib/theme";
import YAxis from "@/components/ui/YAxis";
import { getLineID, getPaths } from "@/lib/d3-utils";
import ShadeRegion from "@/components/ui/ShadeRegion";

export default function BBPosition({
  features,
  width,
  x,
  y,
}: SubplotProps<"bollingerbands">) {
  if (y === undefined) return <></>;
  const { strokeWidth } = svgConfig;
  const path = getPaths<"bollingerbands">(features, [positionFeature], x, y)[
    positionFeature
  ];
  if (!path) return <></>;
  return (
    <>
      <YAxis y={y} width={width} labelFormatter={(value) => value.toFixed(1)} />
      {/* Bollinger Band boundaries */}
      <ShadeRegion
        x={x}
        y={y}
        upper={1.0}
        lower={0.0}
        center={0.5}
        upperColor={priceColors.up}
        lowerColor={priceColors.down}
      />
      {/* position feature */}
      <path
        id={getLineID(bbIDPrefix, positionFeature)}
        d={path}
        fill="none"
        strokeWidth={strokeWidth}
        stroke={colorPalette[2]}
      />
    </>
  );
}
