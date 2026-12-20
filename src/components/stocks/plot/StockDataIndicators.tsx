import * as d3 from "d3";
import type { StockPrice } from "@/apis";
import { plotSizeConfig, priceColors, svgConfig } from "@/lib/theme";
import { priceElementIds } from "@stocks/plot/interactions/price-trend";
import DateLine from "@/components/ui/DateLine";
import type { PriceChartType } from "@/components/stocks/shared";
import ValueLine from "@/components/ui/ValueLine";

type StockDataIndicatorsProps = {
  prices: StockPrice[];
  chartType: PriceChartType;
  width: number;
  height: number;
  y: d3.ScaleLinear<number, number>;
};

export default function StockDataIndicators({
  prices,
  chartType,
  width,
  height,
  y,
}: StockDataIndicatorsProps) {
  const isUp = (prices.at(0)?.close ?? 0) <= (prices.at(-1)?.close ?? 0);
  const lastPrice = prices.at(-1);
  const {
    circleR,
    circleStroke,
    tagHeight,
    tagWidth,
    rectCorner,
    strokeWidthThin,
    dotDasharray,
    tagRightOffset,
  } = svgConfig;

  return (
    <g>
      <g id={priceElementIds.indicatorGroup} opacity={0}>
        <DateLine
          height={height}
          dateGroupId={priceElementIds.indicatorDateGroup}
          dayId={priceElementIds.indicatorDay}
          monthId={priceElementIds.indicatorMonth}
        />
        {chartType === "line" && (
          <circle
            id={priceElementIds.indicatorPoint}
            cx={0}
            cy={lastPrice ? y(lastPrice["close"]) : 0}
            r={circleR}
            strokeWidth={circleStroke}
            fill={isUp ? priceColors.up : priceColors.down}
            opacity={chartType === "line" ? 1 : 0}
            className="stroke-background"
          />
        )}
      </g>
      {/* The last close price value line */}
      <g transform={`translate(0, ${y(prices.at(-1)?.close || 0)})`}>
        <g
          transform={`translate(${plotSizeConfig.yLabelAnchor - tagWidth + tagRightOffset}, 0)`}
        >
          <rect
            x={0}
            y={-tagHeight / 2}
            width={tagWidth}
            height={tagHeight}
            rx={rectCorner}
            fill={isUp ? priceColors.up : priceColors.down}
          />
          <line
            x1={tagWidth}
            x2={width}
            strokeWidth={strokeWidthThin}
            stroke={isUp ? priceColors.up : priceColors.down}
            strokeDasharray={dotDasharray}
          />
          <text
            id={priceElementIds.valuesCurrVal}
            x={tagWidth / 2}
            y={0}
            dy={"0.33em"}
            textAnchor="middle"
            className="fill-background text-xs"
          >
            {prices.at(-1)?.close}
          </text>
        </g>
      </g>
      {/* The hovering price value line */}
      <ValueLine
        yPos={y(prices.at(-1)?.close || 0)}
        width={width}
        value={prices.at(-1)?.close.toFixed(2) || ""}
        groupID={priceElementIds.indicatorValueGroup}
      />
    </g>
  );
}
