import * as d3 from "d3";
import { animationConfig, plotSizeConfig, svgConfig } from "@/lib/theme";

type ValueLineProps = {
  yPos: number;
  width: number;
  groupID: string;
  value: string;
};

export default function ValueLine({ yPos, width, groupID, value }: ValueLineProps) {
  const { markStrokeDasharray, tagWidth, tagHeight, rectCorner, tagRightOffset } =
    svgConfig;
  return (
    <g transform={`translate(0, ${yPos})`} id={groupID} opacity={0}>
      <line
        x1={tagWidth}
        x2={width}
        strokeDasharray={markStrokeDasharray}
        className="stroke-accent-500"
      />
      <g
        transform={`translate(${plotSizeConfig.yLabelAnchor - tagWidth + tagRightOffset}, 0)`}
      >
        <rect
          x={0}
          y={-tagHeight / 2}
          width={tagWidth}
          height={tagHeight}
          rx={rectCorner}
          className="fill-primary"
          opacity={0.9}
        />
        <text
          x={tagWidth / 2}
          y={0}
          dy={"0.33em"}
          textAnchor="middle"
          className="fill-background text-xs"
        >
          {value}
        </text>
      </g>
    </g>
  );
}

export const updateValueLine = (
  valueGroupID: string,
  show: boolean,
  displayValue?: string,
  yPos?: number,
) => {
  const { duration } = animationConfig;
  const lineGroup = d3.select(`#${valueGroupID}`);
  if (lineGroup.empty()) return;
  lineGroup.attr("opacity", show ? 1 : 0);
  if (!show || !yPos || !displayValue) return;
  lineGroup
    .transition()
    .duration(duration)
    .ease(d3.easeLinear)
    .attr("transform", `translate(0 ${yPos})`)
    .select("text")
    .text(displayValue);
};
