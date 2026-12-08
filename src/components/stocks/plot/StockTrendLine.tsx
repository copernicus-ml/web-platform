import type { StockPrice } from "@/apis";
import * as d3 from "d3";
import { priceColors, svgConfig } from "@/lib/theme";

type StockTrendLineProps = {
  prices: StockPrice[];
  x: d3.ScaleBand<string>;
  y: d3.ScaleLinear<number, number>;
  showArea?: boolean;
};

export default function StockTrendLine({
  prices,
  x,
  y,
  showArea = true,
}: StockTrendLineProps) {
  const path = d3
    .line<StockPrice>()
    .x((price) => (x(price.date) ?? 0) + x.bandwidth() / 2)
    .y((price) => y(price.close))(prices);
  const { strokeWidthThick } = svgConfig;

  const strokeColor =
    prices.at(-1)!.close >= prices.at(0)!.close ? priceColors.up : priceColors.down;

  const [chartBottom, chartTop] = y.range();

  const area = d3
    .area<StockPrice>()
    .x((price) => (x(price.date) ?? 0) + x.bandwidth() / 2)
    .y0(chartBottom)
    .y1((price) => y(price.close))(prices);

  if (!path || path.length === 0 || !area) {
    console.error("Failed to create price trend path");
    return <></>;
  }

  const linearGradientID = "stock-trend-gradient";

  return (
    <>
      <defs>
        <linearGradient
          id={linearGradientID}
          x1="0"
          x2="0"
          y1={chartTop}
          y2={chartBottom}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={strokeColor} stopOpacity={0.2} />
          <stop offset="100%" stopColor={strokeColor} stopOpacity={0.0} />
        </linearGradient>
      </defs>
      {showArea && <path d={area} fill={`url(#${linearGradientID})`} />}
      <path d={path} fill="none" stroke={strokeColor} strokeWidth={strokeWidthThick} />
    </>
  );
}
