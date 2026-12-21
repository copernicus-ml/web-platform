import * as d3 from "d3";
import {
  type DEMAFeature,
  type DEMAPeriodOpt,
  type FeatureByGroup,
  type FeatureGroupOpt,
  type StockPrice,
} from "@/apis";
import { getFeatureValues } from "@/lib/d3-utils";
import { updateDateLine } from "@/components/ui/DateLine";
import { updateValueLine } from "@/components/ui/ValueLine";
import { maBiasFeatures, returnFeatures, upDayRatioFeatures } from "./price-momentum";
import { accelerationFeatures } from "./macd";
import { getDEMAFeatureNamesByPeriod } from "./dema";
import {
  volBiasFeatures,
  volChangesFeatures,
  volMARatioFeatures,
} from "./volume-momentum";
import { obvMomentumFeatures, obvPressureFeatures } from "./obv";
import {
  activityScoreFeatures,
  amplitudeFeatures,
  priceAndTurnoverFeatures,
} from "./market-activity";
import { volatilityLogFeature, volatilityRankFeature } from "./volatility";
import { positionFeature, widthFeature } from "./bollinger-bands";
import { rsiFeatures } from "./rsi";
import { kdjCoreFeatures } from "./kdj";
import { cciCoreFeatures } from "./cci";
import { digitToPercent } from "@/lib/utils";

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

// update the horizontal value line
const updateFeatureTrendIndicators = ({
  prices,
  xIdx,
  x,
  featureY,
  subplotName,
  pointerYPos,
  onFeaturePlot,
}: {
  prices: StockPrice[];
  xIdx: number;
  x: d3.ScaleBand<string>;
  subplotName?: string;
  pointerYPos: number;
  onFeaturePlot: boolean;
  featureY?: d3.ScaleLinear<number, number>;
}) => {
  d3.select(`#${featureElementIds.indicatorGroup}`).attr("opacity", 1);
  const { date } = prices[xIdx];
  const xPos = (x(date) ?? 0) + x.bandwidth() / 2;
  updateFeatureDateLine(true, date, xPos);
  if (onFeaturePlot && featureY !== undefined) {
    const safePointerY = Math.max(
      Math.min(pointerYPos, featureY.range()[0]),
      featureY.range()[1],
    );
    updateValueLine(
      featureElementIds.indicatorValueGroup,
      true,
      processValueLineText(subplotName, featureY.invert(safePointerY)),
      safePointerY,
    );
  }
};

const resetFeatureTrendIndicators = () => {
  updateFeatureDateLine(false);
  updateValueLine(featureElementIds.indicatorValueGroup, false);
};

const processValueLineText = (subplotName: string | undefined, value: number) => {
  switch (subplotName) {
    case "maBias":
    case "return":
    case "upDayRatio":
    case "volumeBias":
    case "volumeChanges":
    case "pressure":
    case "amplitude":
      return digitToPercent(value, 1);
    case "spread":
      return digitToPercent(value, 2);
    default:
      return value.toFixed(2);
  }
};

const getDEMAValues = (features: unknown, demaPeriod: string | undefined) => {
  if (demaPeriod === undefined) return undefined;
  const featureNames = getDEMAFeatureNamesByPeriod(demaPeriod as DEMAPeriodOpt);
  const spreadFeatureName = featureNames.filter((featureName) =>
    featureName.endsWith("spread"),
  )[0];
  const values = (features as DEMAFeature[]).map((feature) => feature[spreadFeatureName]);
  return values;
};

const getFeatureFields = (subplotName: string) => {
  switch (subplotName) {
    // pricemomentum
    case "maBias":
      return maBiasFeatures;
    case "return":
      return returnFeatures;
    case "upDayRatio":
      return upDayRatioFeatures;
    // macd
    case "acceleration":
      return accelerationFeatures;
    //volume momentum
    case "volumeBias":
      return volBiasFeatures;
    case "volumeChanges":
      return volChangesFeatures;
    case "volumeMARatio":
      return volMARatioFeatures;
    // obv
    case "pressure":
      return obvPressureFeatures;
    case "momentum":
      return obvMomentumFeatures;
    // market activity
    case "activityScores":
      return activityScoreFeatures;
    case "priceAndTurnover":
      return priceAndTurnoverFeatures;
    case "amplitude":
      return amplitudeFeatures;
    // volatility
    case "logVolatility":
      return volatilityLogFeature;
    case "volatilityRank":
      return volatilityRankFeature;
    // bollinger bands
    case "position":
      return positionFeature;
    case "width":
      return widthFeature;
    // rsi
    case "rsi":
      return rsiFeatures;
    // kdj
    case "kdj":
      return kdjCoreFeatures;
    // cci
    case "cci":
      return cciCoreFeatures;
    default:
      return undefined;
  }
};

export const getValuesByFeatureGroup = (
  features: unknown,
  group: FeatureGroupOpt,
  subplotName: string,
  extraField?: string,
) => {
  const featureFields = getFeatureFields(subplotName);
  if (featureFields === undefined && group !== "dema") return undefined;
  switch (group) {
    case "pricemomentum":
      return getFeatureValues<"pricemomentum">(
        features as FeatureByGroup["pricemomentum"][],
        featureFields as readonly (keyof FeatureByGroup["pricemomentum"])[],
      );
    case "macd":
      return getFeatureValues<"macd">(
        features as FeatureByGroup["macd"][],
        featureFields as readonly (keyof FeatureByGroup["macd"])[],
      );
    case "volumemomentum":
      return getFeatureValues<"volumemomentum">(
        features as FeatureByGroup["volumemomentum"][],
        featureFields as readonly (keyof FeatureByGroup["volumemomentum"])[],
      );
    case "obv":
      return getFeatureValues<"obv">(
        features as FeatureByGroup["obv"][],
        featureFields as readonly (keyof FeatureByGroup["obv"])[],
      );
    case "marketactivity":
      return getFeatureValues<"marketactivity">(
        features as FeatureByGroup["marketactivity"][],
        featureFields as readonly (keyof FeatureByGroup["marketactivity"])[],
      );
    case "volatility":
      return getFeatureValues<"volatility">(
        features as FeatureByGroup["volatility"][],
        featureFields as keyof FeatureByGroup["volatility"],
      );
    case "bollingerbands":
      return getFeatureValues<"bollingerbands">(
        features as FeatureByGroup["bollingerbands"][],
        featureFields as keyof FeatureByGroup["bollingerbands"],
      );
    case "rsi":
      return getFeatureValues<"rsi">(
        features as FeatureByGroup["rsi"][],
        featureFields as keyof FeatureByGroup["rsi"],
      );
    case "kdj":
      return getFeatureValues<"kdj">(
        features as FeatureByGroup["kdj"][],
        featureFields as keyof FeatureByGroup["kdj"],
      );
    case "cci":
      return getFeatureValues<"cci">(
        features as FeatureByGroup["cci"][],
        featureFields as keyof FeatureByGroup["cci"],
      );
    case "dema":
      return getDEMAValues(features, extraField);
    default:
      return undefined;
  }
};

export { featureElementIds, updateFeatureTrendIndicators, resetFeatureTrendIndicators };
