import { addFlashToast } from "@/components/ui/FlashToast";
import XAxis from "@/components/ui/XAxis";
import YAxis from "@/components/ui/YAxis";
import { getXScaleAndLabel, getXTickNumber, getYScale } from "@/lib/d3-utils";
import { plotSizeConfig, priceColors } from "@/lib/theme";
import { useBacktestMetricsQuery } from "@/queries/model_hooks";
import { modelRouteAPI } from "@/routes/model";
import { useRouteContext } from "@tanstack/react-router";
import {
  getICHoverFn,
  getICLeaveFn,
  icIDs,
  modelPlotIDs,
  onLegendClick,
} from "./interaction";
import DateLine from "@/components/ui/DateLine";
import PlotLegend from "@/components/ui/PlotLegend";
import { useTranslation } from "react-i18next";
import ValueLine from "@/components/ui/ValueLine";

const icOpacity = 0.6;
const rankICOpacity = 0.8;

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
  const { t } = useTranslation("model");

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
  const numXTicks = getXTickNumber(width);
  const [x, xLabels] = getXScaleAndLabel(
    dates,
    marginLeft,
    width - marginRight,
    numXTicks,
  );
  const y = getYScale([...ic, ...rankIC, 0], height - marginBottom, marginTop);

  return (
    <>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="cursor-crosshair flex-1 overflow-visible"
        onPointerMove={getICHoverFn(x, y, dates, ic, rankIC)}
        onPointerLeave={getICLeaveFn(ic.at(-1)!, rankIC.at(-1)!)}
      >
        <XAxis labels={xLabels} x={x} xPos={0} yPos={height - marginBottom} />
        <YAxis y={y} width={width} />
        <g id={icIDs.icPlotGroup}>
          {ic.map((val, i) => (
            <rect
              key={`${icIDs.icIDPrefix}-${dates[i]}`}
              x={x(dates[i])}
              y={y(Math.max(val, 0))}
              width={x.bandwidth()}
              height={Math.abs(y(0) - y(val))}
              fill={val > 0 ? priceColors.up : priceColors.down}
              opacity={icOpacity}
            />
          ))}
        </g>
        <g id={icIDs.rankICPlotGroup}>
          {rankIC.map((val, i) => (
            <rect
              key={`${icIDs.rankICIDPrefix}-${dates[i]}`}
              x={x(dates[i])}
              y={y(Math.max(val, 0))}
              width={x.bandwidth()}
              height={Math.abs(y(0) - y(val))}
              fill={val > 0 ? priceColors.up : priceColors.down}
              opacity={rankICOpacity}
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
        <ValueLine
          groupID={modelPlotIDs.indicatorValueGroup}
          width={width}
          value={""}
          yPos={0}
        />
      </svg>
      <div className="h-6 flex w-full items-center justify-center mb-1">
        <PlotLegend
          legendId={icIDs.icLegendID}
          valueId={icIDs.icLegendTextID}
          index={0}
          label={t("plot.ic")}
          color={"var(--color-primary)"}
          opacity={icOpacity}
          value={ic.at(-1)?.toFixed(2)}
          onClick={() => onLegendClick("ic")}
        />
        <PlotLegend
          legendId={icIDs.rankICLegendID}
          valueId={icIDs.rankICLegendTextID}
          index={0}
          label={t("plot.rankIC")}
          color={"var(--color-primary)"}
          opacity={rankICOpacity}
          value={rankIC.at(-1)?.toFixed(2)}
          onClick={() => onLegendClick("rankic")}
        />
      </div>
    </>
  );
}
