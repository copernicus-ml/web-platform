import * as d3 from "d3";
import type { StockPrice } from "@/apis";
import { updateDateLine } from "@/components/ui/DateLine";

const featureElementIds = {
  indicatorGroup: "features-indicator-group",
  indicatorDateGroup: "features-indicator-date",
  indicatorDay: "features-indicator-day",
  indicatorMonth: "features-indicator-month",
  indicatorValueGroup: "features-indicator-value-group",
};

// update the vertical date line
const updateFeatureDateLine = (show: boolean, date?: string, xPos?: number) => {
  const { indicatorGroup, indicatorDay, indicatorMonth } = featureElementIds;
  updateDateLine(indicatorGroup, indicatorDay, indicatorMonth, show, date, xPos);
};

const updateFeatureTrendIndicators = ({
  prices,
  xIdx,
  x,
}: {
  prices: StockPrice[];
  xIdx: number;
  x: d3.ScaleBand<string>;
}) => {
  d3.select(`#${featureElementIds.indicatorGroup}`).attr("opacity", 1);
  const { date } = prices[xIdx];
  const xPos = (x(date) ?? 0) + x.bandwidth() / 2;
  updateFeatureDateLine(true, date, xPos);
};

const resetFeatureTrendIndicators = () => {
  updateFeatureDateLine(false);
};

export { featureElementIds, updateFeatureTrendIndicators, resetFeatureTrendIndicators };
