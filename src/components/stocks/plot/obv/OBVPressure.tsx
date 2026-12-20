import YAxis from "@/components/ui/YAxis";
import { digitToPercent } from "@/lib/utils";
import { getLineID, getPaths } from "@/lib/d3-utils";
import { obvIDPrefix, obvPressureFeatures } from "@stocks/plot/interactions/obv";
import type { SubplotProps } from "@/components/stocks/shared";
import { colorPalette, priceColors, svgConfig } from "@/lib/theme";
import ShadeRegion from "@/components/ui/ShadeRegion";

export default function OBVPressure({ features, width, x, y }: SubplotProps<"obv">) {
  const { strokeWidth, shadeOpacity } = svgConfig;
  const paths = getPaths<"obv">(features, obvPressureFeatures, x, y);
  return (
    <>
      <YAxis
        y={y}
        width={width}
        labelFormatter={(value: number) => digitToPercent(value, 0)}
      />
      <ShadeRegion
        upper={0}
        lower={0}
        x={x}
        y={y}
        upperColor={priceColors.up}
        lowerColor={priceColors.down}
        opacity={shadeOpacity - 0.05}
        center={0}
      />
      {obvPressureFeatures.map((featureName, i) => (
        <g key={getLineID(obvIDPrefix, featureName)}>
          <path
            id={getLineID(obvIDPrefix, featureName)}
            d={paths[featureName]}
            fill="none"
            stroke={colorPalette[i]}
            strokeWidth={strokeWidth}
          />
        </g>
      ))}
    </>
  );
}
