import * as d3 from "d3";
import type {
  FeatureGroupOpt,
  PriceMomentumFeature,
  MarketActivityFeature,
  MACDFeature,
  BollingerBandsFeature,
  DEMAFeature,
  VolumeMomentumFeature,
  RSIFeature,
  OBVFeature,
  KDJFeature,
  StockPrice,
  FeatureByGroup,
  CCIFeature,
  VolatilityFeature,
} from "@/apis";
import { plotSizeConfig } from "@/lib/theme";
import { updatePriceTrendIndicators, resetPriceTrendIndicators } from "./price-trend";
import {
  updateFeatureTrendIndicators,
  resetFeatureTrendIndicators,
} from "@stocks/plot/interactions/feature-trend";
import {
  updatePriceMomentumIndicators,
  resetPriceMomentumIndicators,
} from "@stocks/plot/interactions/price-momentum";
import {
  resetMarketActivityIndicators,
  updateMarketActivityIndicators,
} from "@stocks/plot/interactions/market-activity";
import {
  resetMACDIndicators,
  updateMACDIndicators,
} from "@stocks/plot/interactions/macd";
import {
  resetBBIndicators,
  updateBBIndicators,
} from "@stocks/plot/interactions/bollinger-bands";
import {
  resetDEMAIndicators,
  updateDEMAIndicators,
} from "@stocks/plot/interactions/dema";
import {
  resetVolumeIndicators,
  updateVolumeIndicators,
} from "@stocks/plot/interactions/volume-momentum";
import { updateRSIIndicators, resetRSIIndicators } from "@stocks/plot/interactions/rsi";
import { resetOBVIndicators, updateOBVIndicators } from "@stocks/plot/interactions/obv";
import { resetKDJIndicators, updateKDJIndicators } from "@stocks/plot/interactions/kdj";
import { resetCCIIndicators, updateCCIIndicators } from "@stocks/plot/interactions/cci";
import { resetVolatilityIndicators, updateVolatilityIndicators } from "./volatility";

const getHoverPlotFn = <G extends FeatureGroupOpt>({
  prices,
  features,
  featureGroup,
  subplotName,
  x,
  priceY,
  featureY,
  currPlot,
}: {
  prices: StockPrice[] | undefined;
  features: FeatureByGroup[G][] | undefined;
  featureGroup: FeatureGroupOpt;
  subplotName?: string;
  x: d3.ScaleBand<string>;
  priceY: d3.ScaleLinear<number, number>;
  currPlot: "price" | "feature";
  featureY?: d3.ScaleLinear<number, number>;
}) => {
  if (!prices) return;
  const { marginLeft } = plotSizeConfig;

  return (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const pointerX = event.clientX - rect.x - marginLeft;
    const pointerYPos = event.clientY - rect.y;
    let xIdx = Math.floor(pointerX / x.step());
    xIdx = Math.max(Math.min(xIdx, prices.length - 1), 0);
    updatePriceTrendIndicators({
      prices,
      pointerYPos,
      xIdx,
      x,
      priceY,
      onPricePlot: currPlot === "price",
    });
    updateFeatureTrendIndicators({
      prices,
      xIdx,
      x,
      featureY,
      pointerYPos,
      subplotName,
      onFeaturePlot: currPlot === "feature",
    });
    if (!features) return;
    switch (featureGroup) {
      case "pricemomentum":
        updatePriceMomentumIndicators({
          xIdx,
          features: features as PriceMomentumFeature[],
          x,
          priceY,
        });
        break;
      case "volumemomentum":
        updateVolumeIndicators({
          xIdx,
          prices,
          features: features as VolumeMomentumFeature[],
        });
        break;
      case "volatility":
        updateVolatilityIndicators({ features: features as VolatilityFeature[], xIdx });
        break;
      case "obv":
        updateOBVIndicators({ features: features as OBVFeature[], xIdx });
        break;
      case "marketactivity":
        updateMarketActivityIndicators({
          prices,
          features: features as MarketActivityFeature[],
          xIdx,
        });
        break;
      case "macd":
        updateMACDIndicators({ xIdx, features: features as MACDFeature[], x, priceY });
        break;
      case "bollingerbands":
        updateBBIndicators({
          xIdx,
          features: features as BollingerBandsFeature[],
          x,
          priceY,
        });
        break;
      case "dema":
        updateDEMAIndicators({ xIdx, features: features as DEMAFeature[], x, priceY });
        break;
      case "rsi":
        updateRSIIndicators({ features: features as RSIFeature[], xIdx });
        break;
      case "kdj":
        updateKDJIndicators({ features: features as KDJFeature[], xIdx, x, priceY });
        break;
      case "cci":
        updateCCIIndicators({ features: features as CCIFeature[], xIdx, x, priceY });
        break;
    }
  };
};

const getLeavePlotFn = <G extends FeatureGroupOpt>({
  prices,
  features,
  featureGroup,
}: {
  prices: StockPrice[] | undefined;
  features: FeatureByGroup[G][] | undefined;
  featureGroup: FeatureGroupOpt;
}) => {
  if (!prices) return;
  return () => {
    resetPriceTrendIndicators({ prices });
    resetFeatureTrendIndicators();
    if (!features) return;
    switch (featureGroup) {
      case "pricemomentum":
        resetPriceMomentumIndicators({ features: features as PriceMomentumFeature[] });
        break;
      case "volumemomentum":
        resetVolumeIndicators({ features: features as VolumeMomentumFeature[], prices });
        break;
      case "volatility":
        resetVolatilityIndicators({ features: features as VolatilityFeature[] });
        break;
      case "obv":
        resetOBVIndicators({ features: features as OBVFeature[] });
        break;
      case "marketactivity":
        resetMarketActivityIndicators({
          prices,
          features: features as MarketActivityFeature[],
        });
        break;
      case "macd":
        resetMACDIndicators({ features: features as MACDFeature[] });
        break;
      case "bollingerbands":
        resetBBIndicators({ features: features as BollingerBandsFeature[] });
        break;
      case "dema":
        resetDEMAIndicators({ features: features as DEMAFeature[] });
        break;
      case "rsi":
        resetRSIIndicators({ features: features as RSIFeature[] });
        break;
      case "kdj":
        resetKDJIndicators({ features: features as KDJFeature[] });
        break;
      case "cci":
        resetCCIIndicators({ features: features as CCIFeature[] });
        break;
    }
  };
};

export { getHoverPlotFn, getLeavePlotFn };
