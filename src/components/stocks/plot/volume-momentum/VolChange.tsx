import YAxis from "@/components/ui/YAxis";
import { digitToPercent } from "@/lib/utils";
import { getLineID, getPaths } from "@/lib/d3-utils";
import {
  vmIDPrefix,
  volChangesFeatures,
} from "@stocks/plot/interactions/volume-momentum";
import type { SubplotProps } from "@/components/stocks/shared";
import { colorPalette, svgConfig } from "@/lib/theme";

export default function VolChange({
  features,
  width,
  x,
  y,
}: SubplotProps<"volumemomentum">) {
  if (y === undefined) return <></>;
  const { strokeWidth, markStrokeWidth, markStrokeDasharray } = svgConfig;
  const paths = getPaths<"volumemomentum">(features, volChangesFeatures, x, y);

  return (
    <g>
      <YAxis
        width={width}
        y={y}
        labelFormatter={(value: number) => digitToPercent(value, 0)}
      />
      {volChangesFeatures.map((featureName, i) => (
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
      <line
        x1={x.range()[0]}
        x2={x.range()[1]}
        y1={y(0)}
        y2={y(0)}
        className="stroke-mark"
        strokeWidth={markStrokeWidth}
        strokeDasharray={markStrokeDasharray}
      />
    </g>
  );
}
