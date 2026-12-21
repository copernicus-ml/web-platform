import * as d3 from "d3";
import { animationConfig, plotSizeConfig } from "@/lib/theme";
import { digitToPercent } from "@/lib/utils";
import {
  toggleElement,
  toggleLegend,
  updateCirclePos,
  updateTextValue,
} from "@/lib/d3-utils";
import { updateDateLine } from "@/components/ui/DateLine";
import { updateValueLine } from "@/components/ui/ValueLine";

export const modelPlotIDs = {
  indicatorGroup: "model-indicator-group",
  indicatorDateGroup: "model-indicator-date",
  indicatorDay: "model-indicator-day",
  indicatorMonth: "model-indicator-month",
  indicatorValueGroup: "model-indicator-value-group",
};

export const backtestIDs = {
  navCircleID: "backtest-nav-circle",
  navLegendID: "backtest-nav-legend",
  navLegendTextID: "backtest-nav-legend-text",
  drawdownCircleID: "backtest-drawdown-circle",
  drawdownLegendID: "backtest-drawdown-legend",
  drawdownLegendTextID: "backtest-drawdown-legend-text",
};

export const icIDs = {
  icIDPrefix: "backtest-ic",
  rankICIDPrefix: "backtest-rankic",
  icPlotGroup: "backtest-ic-group",
  icLegendID: "backtest-ic-legend",
  icLegendTextID: "backtest-ic-legend-text",
  rankICPlotGroup: "backtest-rankic-group",
  rankICLegendID: "backtest-rankic-legend",
  rankICLegendTextID: "backtest-rankic-legend-text",
};

export const getNavHoverFn = (
  x: d3.ScaleBand<string>,
  navY: d3.ScaleLinear<number, number>,
  drawdownY: d3.ScaleLinear<number, number>,
  dates: string[],
  navValues: number[],
  drawdownValues: number[],
) => {
  const { marginLeft } = plotSizeConfig;
  const { duration } = animationConfig;
  return (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const pointerPos = event.clientX - rect.x - marginLeft;
    const xIdx = Math.min(
      Math.max(0, Math.floor(pointerPos / x.step())),
      navValues.length - 1,
    );
    const date = dates[xIdx];
    const xPos = x(date)! + x.bandwidth() / 2;
    updateModelDateLine(true, date, xPos);
    updateCirclePos(backtestIDs.navCircleID, duration, 0, navY(navValues[xIdx]));
    updateCirclePos(
      backtestIDs.drawdownCircleID,
      duration,
      0,
      drawdownY(drawdownValues[xIdx]),
    );
    updateTextValue(backtestIDs.navLegendTextID, navValues[xIdx].toFixed(2));
    updateTextValue(
      backtestIDs.drawdownLegendTextID,
      digitToPercent(drawdownValues[xIdx]),
    );

    const pointerY = event.clientY - rect.y;
    const boundedY = Math.min(Math.max(pointerY, navY.range()[1]), drawdownY.range()[0]);
    let displayValue = navY.invert(boundedY).toFixed(2);
    if (boundedY >= drawdownY.range()[1]) {
      displayValue = digitToPercent(drawdownY.invert(boundedY), 1);
    }
    updateValueLine(modelPlotIDs.indicatorValueGroup, true, displayValue, boundedY);
  };
};

export const getNavLeaveFn = (lastNavValue: number, lastDrawdownValue: number) => {
  return () => {
    updateModelDateLine(false);
    updateTextValue(backtestIDs.navLegendTextID, lastNavValue.toFixed(2));
    updateTextValue(backtestIDs.drawdownLegendTextID, digitToPercent(lastDrawdownValue));
    updateValueLine(modelPlotIDs.indicatorValueGroup, false);
  };
};

export const getICHoverFn = (
  x: d3.ScaleBand<string>,
  y: d3.ScaleLinear<number, number>,
  dates: string[],
  icValues: number[],
  rankICValues: number[],
) => {
  const { marginLeft } = plotSizeConfig;
  return (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const pointerPos = event.clientX - rect.x - marginLeft;
    const xIdx = Math.min(
      Math.max(0, Math.floor(pointerPos / x.step())),
      icValues.length - 1,
    );
    const date = dates[xIdx];
    const xPos = x(date)! + x.bandwidth() / 2;
    updateModelDateLine(true, date, xPos);
    updateTextValue(icIDs.icLegendTextID, icValues[xIdx].toFixed(2));
    updateTextValue(icIDs.rankICLegendTextID, rankICValues[xIdx].toFixed(2));

    const pointerY = event.clientY - rect.y;
    const boundedY = Math.min(Math.max(pointerY, y.range()[1]), y.range()[0]);
    const displayValue = y.invert(boundedY).toFixed(2);
    updateValueLine(modelPlotIDs.indicatorValueGroup, true, displayValue, boundedY);
  };
};

export const getICLeaveFn = (lastICValue: number, lastRankICValue: number) => {
  return () => {
    updateModelDateLine(false);
    updateTextValue(icIDs.icLegendTextID, lastICValue.toFixed(2));
    updateTextValue(icIDs.rankICLegendTextID, lastRankICValue.toFixed(2));
    updateValueLine(modelPlotIDs.indicatorValueGroup, false);
  };
};

export const onLegendClick = (element: "ic" | "rankic") => {
  const elementID = element === "ic" ? icIDs.icPlotGroup : icIDs.rankICPlotGroup;
  const legendID = element === "ic" ? icIDs.icLegendID : icIDs.rankICLegendID;
  toggleElement(elementID);
  toggleLegend(legendID);
};

// update the vertical date line
const updateModelDateLine = (show: boolean, date?: string, xPos?: number) => {
  const { indicatorGroup, indicatorDay, indicatorMonth } = modelPlotIDs;
  updateDateLine(indicatorGroup, indicatorDay, indicatorMonth, show, date, xPos);
};
