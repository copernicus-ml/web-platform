import YAxis from "@/components/ui/YAxis";
import { getLineID, getPaths } from "@/lib/d3-utils";
import {
  vmIDPrefix,
  volMARatioFeatures,
} from "@stocks/plot/interactions/volume-momentum";
import type { SubplotProps } from "@/components/stocks/shared";
import { colorPalette, svgConfig } from "@/lib/theme";

export default function VolMARatio({
  features,
  width,
  x,
  y,
}: SubplotProps<"volumemomentum">) {
  if (y === undefined) return <></>;
  const { strokeWidth, markStrokeDasharray, markStrokeWidth } = svgConfig;
  const paths = getPaths<"volumemomentum">(features, volMARatioFeatures, x, y);
  return (
    <>
      <YAxis y={y} width={width} />
      <line
        x1={x.range()[0]}
        x2={x.range()[1]}
        y1={y(1.0)}
        y2={y(1.0)}
        className="stroke-mark"
        strokeWidth={markStrokeWidth}
        strokeDasharray={markStrokeDasharray}
      />
      {volMARatioFeatures.map((featureName, i) => (
        <g key={getLineID(vmIDPrefix, featureName)}>
          <path
            id={getLineID(vmIDPrefix, featureName)}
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
