import * as d3 from "d3";
import { parseVolume, computePriceChange } from "@/lib/utils";
import type { StockPrice } from "@/apis";
import { animationConfig, priceColors } from "@/lib/theme";
import {
  toggleElement,
  toggleLegend,
  updateCirclePos,
  updateTextValue,
} from "@/lib/d3-utils";
import { updateDateLine } from "@/components/ui/DateLine";
import { updateValueLine } from "@/components/ui/ValueLine";

const priceElementIds = {
  indicatorGroup: "price-indicator-group",
  indicatorPoint: "price-indicator-point",
  indicatorDateGroup: "price-indicator-date",
  indicatorDay: "price-indicator-day",
  indicatorMonth: "price-indicator-month",
  indicatorValueGroup: "price-indicator-value-group",
  valuesOpen: "price-values-open",
  valuesClose: "price-values-close",
  valuesHigh: "price-values-high",
  valuesLow: "price-values-low",
  valuesVol: "price-values-vol",
  valuesPctChange: "price-pct-change",
  valuesPctRect: "price-pct-rect",
  valuesCurrGroup: "price-curr-group",
  valuesCurrVal: "price-curr-val",
  volumeBarGroup: "price-vol_group",
  volumeLegend: "price-vol-legend",
  volumeLegendValue: "price-vol-legend-val",
};

const { duration } = animationConfig;

// update the vertical date line
const updatePriceDateLine = (show: boolean, date?: string, xPos?: number) => {
  const { indicatorGroup, indicatorDay, indicatorMonth } = priceElementIds;
  updateDateLine(indicatorGroup, indicatorDay, indicatorMonth, show, date, xPos);
};

const updatePriceValueLine = (show: boolean, displayValue?: string, yPos?: number) => {
  const { indicatorValueGroup } = priceElementIds;
  updateValueLine(indicatorValueGroup, show, displayValue, yPos);
};

// update stock display values (V, L, H, C, O)
const updateDisplayValues = (StockPrice: StockPrice, priceChangePct: string) => {
  const { close, open, high, low, volume } = StockPrice;
  updateTextValue(priceElementIds.valuesClose, close.toFixed(2));
  updateTextValue(priceElementIds.valuesOpen, open.toFixed(2));
  updateTextValue(priceElementIds.valuesHigh, high.toFixed(2));
  updateTextValue(priceElementIds.valuesLow, low.toFixed(2));
  updateTextValue(priceElementIds.valuesVol, parseVolume(volume));
  updateTextValue(priceElementIds.valuesPctChange, priceChangePct);
};

// update volume legend
const updateVolumeLegend = (StockPrice: StockPrice) => {
  const { close, open } = StockPrice;
  const volumeLegend = d3.select(`#${priceElementIds.volumeLegend}`);
  if (!volumeLegend.empty()) {
    const volumeColor = close >= open ? priceColors.up : priceColors.down;
    volumeLegend.select("rect").attr("stroke", volumeColor);
    volumeLegend.select("text").attr("fill", volumeColor);
  }
};

const updatePriceTrendIndicators = ({
  prices,
  pointerY,
  xIdx,
  x,
  y,
  onPricePlot = false,
}: {
  prices: StockPrice[];
  pointerY: number;
  xIdx: number;
  x: d3.ScaleBand<string>;
  y: d3.ScaleLinear<number, number>;
  onPricePlot: boolean;
}) => {
  const indicatorGroup = d3.select(`#${priceElementIds.indicatorGroup}`);
  indicatorGroup.attr("opacity", 1);
  const { date, close } = prices[xIdx];
  d3.select(`#${priceElementIds.valuesPctRect}`).style(
    "background",
    close >= prices[0].close ? priceColors.up : priceColors.down,
  );
  const xPos = (x(date) ?? 0) + x.bandwidth() / 2;
  const yPos = y(close) ?? 0;
  updateCirclePos(priceElementIds.indicatorPoint, duration, 0, yPos);
  updatePriceDateLine(true, date, xPos);
  updateDisplayValues(prices[xIdx], computePriceChange(prices.at(0)!.close, close));
  updateVolumeLegend(prices[xIdx]);
  if (onPricePlot) {
    updatePriceValueLine(true, y.invert(pointerY).toFixed(2), pointerY);
  }
};

const resetPriceTrendIndicators = ({ prices }: { prices: StockPrice[] }) => {
  const lastestStock = prices.at(-1);
  if (!lastestStock) return;
  const { close } = lastestStock;
  d3.select(`#${priceElementIds.valuesPctRect}`).style(
    "background",
    close >= prices[0].close ? priceColors.up : priceColors.down,
  );
  updatePriceDateLine(false);
  updatePriceValueLine(false);
  updateDisplayValues(lastestStock, computePriceChange(prices.at(0)!.close, close));
  updateVolumeLegend(lastestStock);
};

const toggleVolumeGroup = () => {
  toggleElement(priceElementIds.volumeBarGroup);
  toggleLegend(priceElementIds.volumeLegend);
};

export {
  priceElementIds,
  updatePriceTrendIndicators,
  resetPriceTrendIndicators,
  toggleVolumeGroup,
};
