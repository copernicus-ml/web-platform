import { colorPalette, plotSizeConfig, priceColors, svgConfig } from "@/lib/theme";
import { modelRouteAPI } from "@/routes/model";
import XAxis from "@/components/ui/XAxis";
import YAxis from "@/components/ui/YAxis";
import { getArea, getPath, getXScaleAndLabel, getYScale } from "@/lib/d3-utils";
import { backtestIDs, getHoverFn, getLeaveFn, modelPlotIDs } from "./interaction";
import DateLine from "@/components/ui/DateLine";
import { useMemo } from "react";
import PlotLegend from "@/components/ui/PlotLegend";
import { digitToPercent } from "@/lib/utils";

const plotsRatio = 2 / 3;
const plotsGap = 5;
const navColor = colorPalette[2];
const drawdownColor = priceColors.down;
const navGradientID = "model-nav-gradient";
const drawdownGradientID = "model-drawdown-gradient";

type NavTrendProps = {
  width: number;
  frameHeight: number;
};

export default function NavTrend({ width, frameHeight }: NavTrendProps) {
  const height = Math.max(frameHeight - 28, 0);
  const { report } = modelRouteAPI.useLoaderData();

  // calculate plots' dimensions
  const { marginLeft, marginRight, marginBottom, marginTop } = plotSizeConfig;
  const { strokeWidthThick, markStrokeDasharray, markStrokeWidth } = svgConfig;
  const plotSplitY = (height - marginBottom) * plotsRatio;
  const navDomain = [marginTop, plotSplitY];
  const drawdownDomain = [plotSplitY + plotsGap, height - marginBottom];

  const [dates, navValues, drawdownValues] = useMemo(() => {
    const dates: string[] = [];
    const navValues: number[] = [];
    const drawdownValues: number[] = [];
    report.forEach((d) => {
      dates.push(d.date);
      navValues.push(d.nav);
      drawdownValues.push(d.drawdown);
    });
    return [dates, navValues, drawdownValues];
  }, [report]);

  // create plot elements
  const [x, xLabels] = getXScaleAndLabel(dates, marginLeft, width - marginRight);
  const navY = getYScale(navValues, navDomain[1], navDomain[0]);
  const drawdownY = getYScale(drawdownValues, drawdownDomain[1], drawdownDomain[0]);
  const navPath = getPath(dates, navValues, x, navY);
  const navArea = getArea(dates, navValues, x, navY, 1.0);
  const drawdownPath = getPath(dates, drawdownValues, x, drawdownY);
  const drawdownArea = getArea(dates, drawdownValues, x, drawdownY, 0.0);

  if (!navPath || navPath.length === 0 || !drawdownPath || drawdownPath.length == 0) {
    console.error("failed to create nav path");
    return <></>;
  }

  return (
    <>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        onPointerMove={getHoverFn(x, navY, drawdownY, dates, navValues, drawdownValues)}
        onPointerLeave={getLeaveFn(navValues.at(-1)!, drawdownValues.at(-1)!)}
        className="cursor-crosshair flex-1 overflow-visible"
      >
        <defs>
          <linearGradient
            id={navGradientID}
            x1="0"
            x2="0"
            y1={navDomain[0]}
            y2={navDomain[1]}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={navColor} stopOpacity={0.7} />
            <stop offset="100%" stopColor={navColor} stopOpacity={0.0} />
          </linearGradient>
          <linearGradient
            id={drawdownGradientID}
            x1="0"
            x2="0"
            y1={drawdownDomain[0]}
            y2={drawdownDomain[1]}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={drawdownColor} stopOpacity={0.2} />
            <stop offset="100%" stopColor={drawdownColor} stopOpacity={0.0} />
          </linearGradient>
        </defs>
        <XAxis labels={xLabels} x={x} xPos={0} yPos={height - marginBottom} />
        <YAxis width={width} y={navY} />
        <YAxis
          width={width}
          y={drawdownY}
          labelFormatter={(val) => digitToPercent(val, 1)}
        />
        <path d={navArea!} fill={`url(#${navGradientID})`} />
        <path d={drawdownArea!} fill={`url(#${drawdownGradientID})`} />
        <path d={navPath} fill="none" stroke={navColor} strokeWidth={strokeWidthThick} />
        <path
          d={drawdownPath}
          fill="none"
          stroke={drawdownColor}
          strokeWidth={strokeWidthThick}
        />
        <line
          x1={marginLeft + x.bandwidth() / 2}
          x2={width - marginRight - x.bandwidth() / 2}
          y1={navY(1.0)}
          y2={navY(1.0)}
          strokeWidth={markStrokeWidth}
          strokeDasharray={markStrokeDasharray}
          className="stroke-mark"
        />
        <g id={modelPlotIDs.indicatorGroup} opacity={0}>
          <DateLine
            height={height}
            dateGroupId={modelPlotIDs.indicatorDateGroup}
            dayId={modelPlotIDs.indicatorDay}
            monthId={modelPlotIDs.indicatorMonth}
          />
          <circle
            id={backtestIDs.navCircleID}
            cx={0}
            cy={navY(1.0)}
            r={svgConfig.circleR}
            strokeWidth={svgConfig.circleStroke}
            fill={navColor}
            className="stroke-background"
          />
          <circle
            id={backtestIDs.drawdownCircleID}
            cx={0}
            cy={drawdownY(0.0)}
            r={svgConfig.circleR}
            strokeWidth={svgConfig.circleStroke}
            fill={drawdownColor}
            className="stroke-background"
          />
        </g>
      </svg>
      <div className="h-6 flex w-full items-center justify-center mb-1">
        <PlotLegend
          legendId={backtestIDs.navLegendID}
          valueId={backtestIDs.navLegendTextID}
          index={0}
          label="nav"
          color={navColor}
          value={navValues.at(-1)?.toFixed(2)}
        />
        <PlotLegend
          legendId={backtestIDs.drawdownLegendID}
          valueId={backtestIDs.drawdownLegendTextID}
          index={0}
          label="drawdown"
          color={drawdownColor}
          value={digitToPercent(drawdownValues.at(-1)!)}
        />
      </div>
    </>
  );
}
