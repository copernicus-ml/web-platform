import YAxis from "@/components/ui/YAxis";
import { getCircleID, getCirclesGroupID } from "@/lib/d3-utils";
import {
  volatilityIDPrefix,
  volatilityRankFeature,
} from "@stocks/plot/interactions/volatility";
import type { SubplotProps } from "@/components/stocks/shared";
import { colorPalette } from "@/lib/theme";

export default function VolatilityRank({
  features,
  width,
  x,
  y,
}: SubplotProps<"volatility">) {
  if (y === undefined) return <></>;
  return (
    <>
      <YAxis y={y} width={width} />
      <g>
        <g id={getCirclesGroupID(volatilityRankFeature)}>
          {features.map((feature) => (
            <circle
              key={getCircleID(volatilityIDPrefix, volatilityRankFeature + feature.date)}
              cx={(x(feature.date) ?? 0) + x.bandwidth() / 2}
              cy={y(feature[volatilityRankFeature])}
              r={3}
              strokeWidth={2}
              stroke={colorPalette[0]}
              className="fill-background"
            />
          ))}
        </g>
      </g>
    </>
  );
}
