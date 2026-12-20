import type { FeatureByGroup, FeatureGroupOpt } from "@/apis";
import * as d3 from "d3";

const getLineID = (idPrefix: string, featureName: string) =>
  `${idPrefix}-line-${featureName}`;
const getCrossLinesID = (idPrefix: string, featureName: string) =>
  `${idPrefix}-cross-lines-${featureName}`;
const getLegendID = (idPrefix: string, featureName: string) =>
  `${idPrefix}-legend-${featureName}`;
const getLegendValueID = (idPrefix: string, featureName: string) =>
  `${idPrefix}-legend-text-${featureName}`;
const getCirclesGroupID = (idPrefix: string) => `${idPrefix}-circles`;
const getCircleID = (idPrefix: string, featureName: string) =>
  `${idPrefix}-circle-${featureName}`;
const getBarGroupID = (idPrefix: string, featureName: string) =>
  `${idPrefix}-bars-${featureName}`;

const updateTextValue = (id: string, text: string) => {
  d3.select(`#${id}`).text(text);
};

const updateCircleOpacity = (id: string, hovering: boolean, opacity?: number) => {
  const circleGroup = d3.select(`#${id}`);
  if (circleGroup.empty()) return;
  if (circleGroup.attr("data-on") !== "off") {
    circleGroup.attr("opacity", hovering ? (opacity ?? 1) : 0);
  }
};

const updateCirclePos = (id: string, duration: number, cx: number, cy: number) => {
  const circle = d3.select(`#${id}`);
  circle
    .transition()
    .duration(duration)
    .ease(d3.easeLinear)
    .attr("cx", cx)
    .attr("cy", cy);
};

const updateLegendColor = (id: string, color: string) => {
  const legend = d3.select(`#${id}`);
  legend.select("rect").attr("stroke", color);
  legend.select("text").attr("fill", color);
};

const toggleLegend = (
  id: string,
  hiddenOpacity: number = 0.3,
  visibleOpacity: number = 1.0,
) => {
  const element = d3.select(`#${id}`);
  if (element.empty()) return;
  const currState = element.attr("data-on") ?? "on";
  if (currState === "on") {
    element.style("opacity", Math.max(0.0, hiddenOpacity));
  } else {
    element.style("opacity", Math.min(1.0, visibleOpacity));
  }
  element.attr("data-on", currState === "on" ? "off" : "on");
};

const toggleElement = (
  id: string,
  hiddenOpacity: number = 0,
  visibleOpacity: number = 1.0,
) => {
  // const { duration } = animationConfig;
  const element = d3.select(`#${id}`);
  if (element.empty()) return;
  const currState = element.attr("data-on") ?? "on";
  if (currState === "on") {
    element.attr("opacity", Math.max(0.0, hiddenOpacity));
  } else {
    element.attr("opacity", Math.min(1.0, visibleOpacity));
  }
  element.attr("data-on", currState === "on" ? "off" : "on");
};

const getYScale = (
  values: number[],
  low: number,
  high: number,
  centralize?: boolean,
): d3.ScaleLinear<number, number> => {
  let [yMax, yMin] = [-Infinity, Infinity];
  values.forEach((value) => {
    yMax = Math.max(yMax, value);
    yMin = Math.min(yMin, value);
  });
  const yPadding = (yMax - yMin) * 0.05 || 1;
  // this line avoids wrong y scale before the plot got a proper height
  const range = low >= high ? [low, high] : [0, 0];
  if (centralize) {
    yMax = yMax / 2;
    const y = d3.scaleLinear([-yMax - yPadding, yMax + yPadding], range);
    return y;
  } else {
    const y = d3.scaleLinear([yMin - yPadding, yMax + yPadding], range);
    return y;
  }
};

const getFeatureValues = <G extends FeatureGroupOpt>(
  features: FeatureByGroup[G][],
  featureNames:
    readonly (keyof FeatureByGroup[G])[] | Extract<keyof FeatureByGroup[G], string>,
) => {
  const parsedFeatureNames =
    typeof featureNames === "string" ? [featureNames] : featureNames;
  const featureValues = features.reduce((acc, feature) => {
    parsedFeatureNames.forEach((featureName) => {
      acc.push(feature[featureName] as number);
    });
    return acc;
  }, [] as number[]);
  return featureValues;
};

const getPaths = <G extends FeatureGroupOpt>(
  features: FeatureByGroup[G][],
  featureNames: readonly (keyof FeatureByGroup[G])[],
  x: d3.ScaleBand<string>,
  y: d3.ScaleLinear<number, number>,
) => {
  const paths: Record<string, string> = {};
  featureNames.forEach((featureName) => {
    const path = d3
      .line<FeatureByGroup[G]>()
      .defined(
        (feature) =>
          (feature[featureName] as number) >= y.domain()[0] &&
          (feature[featureName] as number) <= y.domain()[1],
      )
      .x((feature) => (x(feature.date) ?? 0) + x.bandwidth() / 2)
      .y((feature) => y(feature[featureName] as number))(features);
    if (path != null) paths[featureName as string] = path;
  });
  return paths;
};

export const getPath = (
  xs: string[],
  ys: number[],
  x: d3.ScaleBand<string>,
  y: d3.ScaleLinear<number, number>,
) => {
  const pairs: [string, number][] = xs.map((val, i) => [val, ys[i]]);
  return d3
    .line<[string, number]>()
    .x((val) => (x(val[0]) || 0) + x.bandwidth() / 2)
    .y((val) => y(val[1]))(pairs);
};

export const getArea = (
  xs: string[],
  ys: number[],
  x: d3.ScaleBand<string>,
  y: d3.ScaleLinear<number, number>,
  y0?: number,
) => {
  const pairs: [string, number][] = xs.map((val, i) => [val, ys[i]]);
  return d3
    .area<[string, number]>()
    .x((val) => (x(val[0]) || 0) + x.bandwidth() / 2)
    .y0(y0 === undefined ? y.range()[0] : y(y0))
    .y1((val) => y(val[1]))(pairs);
};

export const getXScaleAndLabel = (
  vals: string[],
  startPos: number,
  endPos: number,
  numTicks: number = 30,
  padding: number = 0.2,
): [d3.ScaleBand<string>, string[]] => {
  const x = d3.scaleBand(vals, [startPos, endPos]).paddingInner(padding);
  const xSteps = Math.floor(vals.length / numTicks);
  const labels: string[] = vals.filter((_, i) => (vals.length - 1 - i) % xSteps === 0);
  return [x, labels];
};

export const getXTickNumber = (width: number) => {
  if (width <= 512) return 14;
  if (width <= 640) return 16;
  if (width <= 896) return 22;
  if (width <= 1024) return 30;
  return 34;
};

export {
  updateCirclePos,
  updateCircleOpacity,
  updateTextValue,
  updateLegendColor,
  toggleElement,
  toggleLegend,
  getFeatureValues,
  getLineID,
  getCrossLinesID,
  getLegendID,
  getLegendValueID,
  getCirclesGroupID,
  getCircleID,
  getBarGroupID,
  getYScale,
  getPaths,
};
