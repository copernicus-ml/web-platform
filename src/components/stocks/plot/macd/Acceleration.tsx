import { colorPalette, priceColors } from "@/lib/theme";
import { accelerationFeatures, macdIDPrefix } from "@stocks/plot/interactions/macd";
import YAxis from "@/components/ui/YAxis";
import type { SubplotProps } from "@/components/stocks/shared";
import CrossoverSignals from "./CrossoverSignals";
import { getBarGroupID, getLineID, getPaths } from "@/lib/d3-utils";

export default function Acceleration({ features, width, x, y }: SubplotProps<"macd">) {
  const paths = getPaths<"macd">(
    features,
    accelerationFeatures.filter((featureName) => featureName != "hist"),
    x,
    y,
  );

  return (
    <>
      <YAxis y={y} width={width} />
      <CrossoverSignals features={features} x={x} y={y} currPlot="feature" />
      <g id={getBarGroupID(macdIDPrefix, "hist")}>
        {features.map((feature) => (
          <rect
            key={`macd-hist-${feature.date}`}
            x={x(feature.date)}
            y={feature.hist >= 0 ? y(feature.hist) : y(0)}
            width={x.bandwidth()}
            height={Math.abs(y(0) - y(feature.hist))}
            fill={feature.hist >= 0 ? priceColors.up : priceColors.down}
            opacity={0.6}
          />
        ))}
      </g>
      {Object.entries(paths).map(([featureName, d], i) => (
        <path
          key={getLineID(macdIDPrefix, featureName)}
          id={getLineID(macdIDPrefix, featureName)}
          d={d}
          fill="none"
          stroke={colorPalette[i]}
          strokeWidth={1.5}
        />
      ))}
    </>
  );
}
