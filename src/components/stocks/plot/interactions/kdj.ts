import * as d3 from "d3";
import type { KDJFeature } from "@/apis";
import {
  getCircleID,
  getLegendID,
  getLegendValueID,
  getLineID,
  toggleElement,
  toggleLegend,
  updateCircleOpacity,
  updateCirclePos,
  updateTextValue,
} from "@/lib/d3-utils";
import { animationConfig } from "@/lib/theme";

const kdjLowHighFeatures = ["kdjHigh9", "kdjLow9"] as const;
const kdjCoreFeatures = ["kdjK", "kdjD", "kdjJ"] as const;
const kdjIDPrefix = "kdj";

const toggleKDJElement = (featureName: string) => {
  toggleLegend(getLegendID(kdjIDPrefix, featureName));
  toggleElement(getLineID(kdjIDPrefix, featureName));
  toggleElement(getCircleID(kdjIDPrefix, featureName), 0.0, 0.0);
};

const updateIndicators = (
  feature: KDJFeature,
  hovering: boolean,
  x?: d3.ScaleBand<string>,
  priceY?: d3.ScaleLinear<number, number>,
) => {
  const { duration } = animationConfig;
  [...kdjLowHighFeatures, ...kdjCoreFeatures].forEach((featureName) => {
    updateTextValue(
      getLegendValueID(kdjIDPrefix, featureName),
      feature[featureName].toFixed(2),
    );
    updateCircleOpacity(getCircleID(kdjIDPrefix, featureName), hovering);
    if (x && priceY) {
      updateCirclePos(
        getCircleID(kdjIDPrefix, featureName),
        duration,
        (x(feature.date) ?? 0) + x.bandwidth() / 2,
        priceY(feature[featureName]),
      );
    }
  });
};

const updateKDJIndicators = ({
  features,
  xIdx,
  x,
  priceY,
}: {
  features: KDJFeature[];
  xIdx: number;
  x: d3.ScaleBand<string>;
  priceY: d3.ScaleLinear<number, number>;
}) => {
  const currFeature = features.at(xIdx);
  if (!currFeature) return;
  updateIndicators(currFeature, true, x, priceY);
};

const resetKDJIndicators = ({ features }: { features: KDJFeature[] }) => {
  const lastFeature = features.at(-1);
  if (!lastFeature) return;
  updateIndicators(lastFeature, false);
};

export {
  kdjCoreFeatures,
  kdjLowHighFeatures,
  kdjIDPrefix,
  toggleKDJElement,
  updateKDJIndicators,
  resetKDJIndicators,
};
