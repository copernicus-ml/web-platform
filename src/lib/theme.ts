const priceColors = {
  up: "var(--color-price-up)",
  down: "var(--color-price-down)",
};

const colorPalette = [
  "var(--color-purple)",
  "var(--color-yellow)",
  "var(--color-blue)",
  "var(--color-red)",
];

const markColor = "var(--color-mark)";

const animationConfig = {
  duration: 30,
};

export const plotSizeConfig = {
  marginTop: 10,
  marginRight: 15,
  marginBottom: 43,
  marginLeft: 45,
  yLabelAnchor: 40,
};

const svgConfig = {
  strokeWidthThin: 1.0,
  strokeWidth: 1.3,
  strokeWidthThick: 1.7,
  opacity: 0.7,
  strokeDasharray: "10 4",
  dotDasharray: "2 3",
  markStrokeWidth: 1.3,
  markStrokeDasharray: "6 4",
  shadeOpacity: 0.15,
  circleR: 4,
  circleStroke: 2,
  rectCorner: 0,

  // the x hover value tag
  tagWidth: 48,
  tagRightOffset: 10,
  tagHeight: 20,
};

export { markColor, priceColors, animationConfig, svgConfig, colorPalette };
