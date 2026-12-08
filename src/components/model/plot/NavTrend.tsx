import { colorPalette, plotSizeConfig, priceColors, svgConfig } from "@/lib/theme";
import { modelRouteAPI } from "@/routes/model";
import XAxis from "@/components/ui/XAxis";
import YAxis from "@/components/ui/YAxis";
import { getArea, getPath, getXScaleAndLabel, getYScale } from "@/lib/d3-utils";

type NavTrendProps = {
  width: number;
  height: number;
};
const plotsRatio = 2 / 3;
const plotsGap = 10;
const navColor = colorPalette[2];
const drawdownColor = priceColors.down;
const navGradientID = "model-nav-gradient";
const drawdownGradientID = "model-drawdown-gradient";

export default function NavTrend({ width, height }: NavTrendProps) {
  const { report } = modelRouteAPI.useLoaderData();

  const { marginLeft, marginRight, marginBottom, marginTop } = plotSizeConfig;
  const { strokeWidthThick, markStrokeDasharray, markStrokeWidth } = svgConfig;
  const plotSplitY = (height - marginBottom) * plotsRatio;
  const navDomain = [marginTop, plotSplitY];
  const drawdownDomain = [plotSplitY + plotsGap, height - marginBottom];

  const dates = report.map((d) => d.date);
  const navValues = report.map((data) => data.nav);
  const drawdownValues = report.map((data) => data.drawdown);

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
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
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
      <YAxis width={width} y={drawdownY} />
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
    </svg>
  );
}
