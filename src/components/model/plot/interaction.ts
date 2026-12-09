import * as d3 from "d3";
import { animationConfig, plotSizeConfig } from "@/lib/theme";
import { digitToPercent, getMonthName, parseDate } from "@/lib/utils";
import {
  toggleElement,
  toggleLegend,
  updateCirclePos,
  updateTextValue,
} from "@/lib/d3-utils";

export const modelPlotIDs = {
  indicatorGroup: "model-indicator-group",
  indicatorDateGroup: "model-indicator-date",
  indicatorDay: "model-indicator-day",
  indicatorMonth: "model-indicator-month",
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
    updateDateLine(true, date, xPos);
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
  };
};

export const getNavLeaveFn = (lastNavValue: number, lastDrawdownValue: number) => {
  return () => {
    updateDateLine(false);
    updateTextValue(backtestIDs.navLegendTextID, lastNavValue.toFixed(2));
    updateTextValue(backtestIDs.drawdownLegendTextID, digitToPercent(lastDrawdownValue));
  };
};

export const getICHoverFn = (
  x: d3.ScaleBand<string>,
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
    updateDateLine(true, date, xPos);
    updateTextValue(icIDs.icLegendTextID, icValues[xIdx].toFixed(2));
    updateTextValue(icIDs.rankICLegendTextID, rankICValues[xIdx].toFixed(2));
  };
};

export const getICLeaveFn = (lastICValue: number, lastRankICValue: number) => {
  return () => {
    updateDateLine(false);
    updateTextValue(icIDs.icLegendTextID, lastICValue.toFixed(2));
    updateTextValue(icIDs.rankICLegendTextID, lastRankICValue.toFixed(2));
  };
};

export const onLegendClick = (element: "ic" | "rankic") => {
  const elementID = element === "ic" ? icIDs.icPlotGroup : icIDs.rankICPlotGroup;
  const legendID = element === "ic" ? icIDs.icLegendID : icIDs.rankICLegendID;
  toggleElement(elementID);
  toggleLegend(legendID);
};

// update the vertical date line
const updateDateLine = (show: boolean, date?: string, xPos?: number) => {
  const { duration } = animationConfig;
  const { indicatorDateGroup, indicatorGroup, indicatorDay, indicatorMonth } =
    modelPlotIDs;
  d3.select(`#${indicatorGroup}`).attr("opacity", show ? 1 : 0);
  if (!show || !date) return;
  const dateElements = parseDate(date);
  // update line position
  d3.select(`#${indicatorGroup}`)
    .transition()
    .duration(duration)
    .ease(d3.easeLinear)
    .attr("transform", `translate(${xPos} 0)`);
  // update date value
  const dateGroup = d3.select(`#${indicatorDateGroup}`);
  dateGroup.select(`#${indicatorDay}`).text(dateElements[2]);
  dateGroup.select(`#${indicatorMonth}`).text(getMonthName(dateElements[1]));
};
