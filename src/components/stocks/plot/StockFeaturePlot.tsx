import * as d3 from "d3";
import { useAtomValue } from "jotai";
import type {
  PriceMomentumFeature,
  MarketActivityFeature,
  MACDFeature,
  BollingerBandsFeature,
  DEMAFeature,
  VolumeMomentumFeature,
  RSIFeature,
  OBVFeature,
  KDJFeature,
  CCIFeature,
  VolatilityFeature,
  FeatureGroupOpt,
} from "@/apis";
import { getHoverPlotFn, getLeavePlotFn } from "@stocks/plot/interactions/hover";
import { plotSizeConfig } from "@/lib/theme";
import XAxis from "@/components/ui/XAxis";
import StockFeatureIndicators from "@stocks/plot/StockFeatureIndicators";
import PMFeature from "@stocks/plot/price-momentum/PMFeature";
import { demaPeriodAtom, plotConfigAtom } from "@/atoms/plot";
import MACDFeaturePlot from "@stocks/plot/macd/MACDFeaturePlot";
import MarketFeaturePlot from "@stocks/plot/market-activity/MarketFeaturePlot";
import BBFeaturePlot from "@stocks/plot/bollinger-bands/BBFeaturePlot";
import DEMAFeaturePlot from "@stocks/plot/dema/DEMAFeaturePlot";
import VolumeFeaturePlot from "@stocks/plot/volume-momentum/VolumeFeaturePlot";
import RSIPlot from "@stocks/plot/rsi/RSIPlot";
import OBVFeaturePlot from "@stocks/plot/obv/OBVFeaturePlot";
import KDJCorePlot from "@stocks/plot/kdj/KDJCorePlot";
import CCICorePlot from "@stocks/plot/cci/CCICorePlot";
import VolatilityFeaturesPlot from "@stocks/plot/volatility/VolatilityFeaturesPlot";
import { stockRouteAPI } from "@/routes/stocks.$symbol";
import { getXTickNumber, getYScale } from "@/lib/d3-utils";
import ValueLine from "@/components/ui/ValueLine";
import { featureElementIds, getValuesByFeatureGroup } from "./interactions/feature-trend";

type StockFeaturePlotProps = {
  width: number;
  height: number;
  featureGroup: FeatureGroupOpt;
  featureSubPlot: string;
  maxXTickNum?: number;
};

export default function StockFeaturePlot({
  width,
  featureGroup,
  featureSubPlot,
  height,
}: StockFeaturePlotProps) {
  const { marginRight, marginBottom, marginLeft, marginTop } = plotSizeConfig;
  const { referenceHeight } = useAtomValue(plotConfigAtom);
  const demaPeriod = useAtomValue(demaPeriodAtom);
  const { features, prices } = stockRouteAPI.useLoaderData();
  if (!features) return <></>;
  // get feature features y scale
  let y = undefined;
  let featureValues: number[] | undefined;
  if (featureGroup === "dema") {
    featureValues = getValuesByFeatureGroup(
      features,
      featureGroup,
      featureSubPlot,
      demaPeriod,
    );
  } else {
    featureValues = getValuesByFeatureGroup(features, featureGroup, featureSubPlot);
  }
  if (featureValues !== undefined) {
    const centralize = featureSubPlot === "width";
    y = getYScale(featureValues, height - marginBottom, marginTop, centralize);
  }
  // there might be a delay in switching to the default subplot when
  // changing the feature group, therefore at very short period y can be [NaN, Nan]
  if (y === undefined || y.domain().includes(NaN)) {
    return <></>;
  }

  // get price y scale
  const priceValues = prices.reduce((acc, price) => {
    acc.push(price.high);
    acc.push(price.low);
    return acc;
  }, [] as number[]);
  const priceY = getYScale(priceValues, referenceHeight - marginBottom, marginTop);

  const x = d3
    .scaleBand(
      features.map((d) => d.date),
      [marginLeft, width - marginRight],
    )
    .paddingInner(0.2);

  const tickNumber = getXTickNumber(width);
  const xSteps = Math.floor(features.length / tickNumber);
  const xLabels = features
    .filter((_, i) => (features.length - 1 - i) % xSteps == 0)
    .map((d) => d.date);

  // controls hover-based indicators
  const onPointerMove = getHoverPlotFn({
    prices,
    features,
    featureGroup,
    subplotName: featureSubPlot,
    x,
    priceY,
    featureY: y,
    currPlot: "feature",
  });
  const onPointerLeave = getLeavePlotFn({
    prices,
    features,
    featureGroup,
  });

  const getFeaturePlot = () => {
    switch (featureGroup) {
      case "pricemomentum":
        return (
          <PMFeature
            features={features as PriceMomentumFeature[]}
            width={width}
            x={x}
            y={y}
            subplotName={featureSubPlot}
          />
        );
      case "volumemomentum":
        return (
          <VolumeFeaturePlot
            features={features as VolumeMomentumFeature[]}
            width={width}
            x={x}
            y={y}
            subplotName={featureSubPlot}
          />
        );
      case "volatility":
        return (
          <VolatilityFeaturesPlot
            features={features as VolatilityFeature[]}
            width={width}
            subplotName={featureSubPlot}
            x={x}
            y={y}
          />
        );
      case "obv":
        return (
          <OBVFeaturePlot
            features={features as OBVFeature[]}
            width={width}
            x={x}
            y={y}
            subplotName={featureSubPlot}
          />
        );
      case "marketactivity":
        return (
          <MarketFeaturePlot
            features={features as MarketActivityFeature[]}
            width={width}
            x={x}
            y={y}
            subplotName={featureSubPlot}
          />
        );
      case "macd":
        return (
          <MACDFeaturePlot
            features={features as MACDFeature[]}
            width={width}
            x={x}
            y={y}
          />
        );
      case "bollingerbands":
        return (
          <BBFeaturePlot
            features={features as BollingerBandsFeature[]}
            subplotName={featureSubPlot}
            width={width}
            x={x}
            y={y}
          />
        );
      case "dema":
        return (
          <DEMAFeaturePlot
            features={features as DEMAFeature[]}
            width={width}
            x={x}
            y={y}
          />
        );
      case "rsi":
        return <RSIPlot features={features as RSIFeature[]} width={width} x={x} y={y} />;
      case "kdj":
        return (
          <KDJCorePlot features={features as KDJFeature[]} width={width} x={x} y={y} />
        );
      case "cci":
        return (
          <CCICorePlot features={features as CCIFeature[]} width={width} x={x} y={y} />
        );
      default:
        return <></>;
    }
  };

  return (
    <svg
      width={width}
      height={height}
      className="overflow-visible hover:cursor-crosshair"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <XAxis labels={xLabels} x={x} xPos={0} yPos={height - marginBottom} />
      {getFeaturePlot()}
      <StockFeatureIndicators height={height} />
      <ValueLine
        yPos={0}
        width={width}
        groupID={featureElementIds.indicatorValueGroup}
        value=""
      />
    </svg>
  );
}
