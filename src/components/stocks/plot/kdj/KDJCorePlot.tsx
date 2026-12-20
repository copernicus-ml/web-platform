import YAxis from "@/components/ui/YAxis";
import { getLineID, getPaths } from "@/lib/d3-utils";
import { kdjCoreFeatures, kdjIDPrefix } from "@stocks/plot/interactions/kdj";
import type { SubplotProps } from "@/components/stocks/shared";
import { colorPalette, priceColors, svgConfig } from "@/lib/theme";
import ShadeRegion from "@/components/ui/ShadeRegion";

export default function KDJCorePlot({ features, width, x, y }: SubplotProps<"kdj">) {
  const { strokeWidth } = svgConfig;
  const paths = getPaths<"kdj">(features, kdjCoreFeatures, x, y);

  return (
    <>
      <YAxis y={y} width={width} />
      <ShadeRegion
        x={x}
        y={y}
        upper={80}
        lower={20}
        center={50}
        upperColor={priceColors.down}
        lowerColor={priceColors.up}
      />
      {kdjCoreFeatures.map((featureName, i) => (
        <path
          key={getLineID(kdjIDPrefix, featureName)}
          id={getLineID(kdjIDPrefix, featureName)}
          d={paths[featureName]}
          fill="none"
          stroke={colorPalette[i]}
          strokeWidth={strokeWidth}
        />
      ))}
    </>
  );
}
