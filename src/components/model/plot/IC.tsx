import { addFlashToast } from "@/components/ui/FlashToast";
import XAxis from "@/components/ui/XAxis";
import YAxis from "@/components/ui/YAxis";
import { getXScaleAndLabel, getYScale } from "@/lib/d3-utils";
import { plotSizeConfig, priceColors } from "@/lib/theme";
import { useBacktestMetricsQuery } from "@/queries/useBacktestMetricsQuery";
import { modelRouteAPI } from "@/routes/model";
import { useRouteContext } from "@tanstack/react-router";
import { getICHoverFn, getICLeaveFn, icIDs, modelPlotIDs } from "./interaction";
import DateLine from "@/components/ui/DateLine";

type ICProps = {
  width: number;
  height: number;
};

export default function IC({ width, height }: ICProps) {
  // fetch data lazily
  const getToken = useRouteContext({
    from: "__root__",
    select: (context) => context.auth.getToken,
  });
  const modelType = modelRouteAPI.useSearch({ select: (search) => search.type });
  const {
    data: metrics,
    isLoading,
    isError,
    error,
  } = useBacktestMetricsQuery(getToken, modelType);

  if (isLoading || isError) {
    if (isError) {
      addFlashToast({
        title: "failed to get ic metrics",
        description: String(error),
        type: "error",
        timeout: 3000,
      });
    }
    return <></>;
  }

  if (!metrics || metrics.length === 0) return <></>;
  const { marginLeft, marginRight, marginBottom, marginTop } = plotSizeConfig;
  const dates: string[] = [];
  const ic: number[] = [];
  const rankIC: number[] = [];
  metrics.forEach((d) => {
    dates.push(d.date);
    ic.push(d.ic);
    rankIC.push(d.rankIC);
  });
  const [x, xLabels] = getXScaleAndLabel(dates, marginLeft, width - marginRight);
  const y = getYScale([...ic, ...rankIC, 0], height - marginBottom, marginTop);

  return (
    <>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="cursor-crosshair flex-1 overflow-visible"
        onPointerMove={getICHoverFn(x, dates, ic)}
        onPointerLeave={getICLeaveFn()}
      >
        <XAxis labels={xLabels} x={x} xPos={0} yPos={height - marginBottom} />
        <YAxis y={y} width={width} />
        <g>
          {ic.map((val, i) => (
            <rect
              id={`${icIDs.icIDPrefix}-${dates[i]}`}
              x={x(dates[i])}
              y={y(Math.max(val, 0))}
              width={x.bandwidth()}
              height={Math.abs(y(0) - y(val))}
              fill={val > 0 ? priceColors.up : priceColors.down}
              opacity={0.5}
            />
          ))}
        </g>
        <g>
          {rankIC.map((val, i) => (
            <rect
              id={`${icIDs.rankICIDPrefix}-${dates[i]}`}
              x={x(dates[i])}
              y={y(Math.max(val, 0))}
              width={x.bandwidth()}
              height={Math.abs(y(0) - y(val))}
              fill={val > 0 ? priceColors.up : priceColors.down}
              opacity={0.7}
            />
          ))}
        </g>
        <g id={modelPlotIDs.indicatorGroup} opacity={0}>
          <DateLine
            height={height}
            dateGroupId={modelPlotIDs.indicatorDateGroup}
            dayId={modelPlotIDs.indicatorDay}
            monthId={modelPlotIDs.indicatorMonth}
          />
        </g>
      </svg>
    </>
  );
}
