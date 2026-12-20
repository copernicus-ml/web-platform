import type { CCIFeature } from "@/apis";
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

const cciIDPrefix = "cci";
const cciTpFeatures = ["tp", "tpSma"] as const;
const cciCoreFeatures = ["cci", "cciMa5"] as const;

const toggleCCIElement = (featureName: string) => {
  toggleLegend(getLegendID(cciIDPrefix, featureName));
  toggleElement(getLineID(cciIDPrefix, featureName));
  toggleElement(getCircleID(cciIDPrefix, featureName), 0.0, 0.0);
};

const updateIndicators = (
  feature: CCIFeature,
  hovering: boolean,
  x?: d3.ScaleBand<string>,
  priceY?: d3.ScaleLinear<number, number>,
) => {
  const { duration } = animationConfig;
  [...cciTpFeatures, ...cciCoreFeatures].forEach((featureName) => {
    updateTextValue(
      getLegendValueID(cciIDPrefix, featureName),
      feature[featureName].toFixed(2),
    );
    updateCircleOpacity(getCircleID(cciIDPrefix, featureName), hovering);
    if (x && priceY) {
      updateCirclePos(
        getCircleID(cciIDPrefix, featureName),
        duration,
        (x(feature.date) ?? 0) + x.bandwidth() / 2,
        priceY(feature[featureName]),
      );
    }
  });
};

const updateCCIIndicators = ({
  features,
  xIdx,
  x,
  priceY,
}: {
  features: CCIFeature[];
  xIdx: number;
  x: d3.ScaleBand<string>;
  priceY: d3.ScaleLinear<number, number>;
}) => {
  const currFeature = features.at(xIdx);
  if (!currFeature) return;
  updateIndicators(currFeature, true, x, priceY);
};

const resetCCIIndicators = ({ features }: { features: CCIFeature[] }) => {
  const lastFeature = features.at(-1);
  if (!lastFeature) return;
  updateIndicators(lastFeature, false);
};

export {
  cciIDPrefix,
  cciTpFeatures,
  cciCoreFeatures,
  toggleCCIElement,
  updateCCIIndicators,
  resetCCIIndicators,
};
