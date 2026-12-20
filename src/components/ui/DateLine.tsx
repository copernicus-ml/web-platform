import * as d3 from "d3";
import { animationConfig, plotSizeConfig, svgConfig } from "@/lib/theme";
import { getMonthName, parseDate } from "@/lib/utils";

type DateLineProps = {
  height: number;
  dateGroupId: string;
  dayId: string;
  monthId: string;
};

export default function DateLine({ height, dateGroupId, dayId, monthId }: DateLineProps) {
  const { marginTop, marginBottom } = plotSizeConfig;
  return (
    <>
      {/* Vertical dashed line */}
      <line
        x1={0}
        x2={0}
        y1={marginTop}
        y2={height - marginBottom}
        strokeDasharray={svgConfig.markStrokeDasharray}
        className="stroke-accent-500"
      />
      {/* Date indicators */}
      <g
        id={dateGroupId}
        transform={`translate(0 ${height - marginBottom})`}
        className="text-xs"
      >
        <rect
          x={-18}
          y={2}
          width={36}
          height={36}
          rx={svgConfig.rectCorner}
          className="fill-primary"
          opacity={0.9}
        />
        <text
          id={dayId}
          x={0}
          y={16}
          textAnchor="middle"
          className="fill-background"
        ></text>
        <text
          id={monthId}
          x={0}
          y={32}
          textAnchor="middle"
          className="fill-background"
        ></text>
      </g>
    </>
  );
}

export const updateDateLine = (
  indicatorGroupID: string,
  dayGroupID: string,
  monthGroupID: string,
  show: boolean,
  date?: string,
  xPos?: number,
) => {
  const { duration } = animationConfig;
  const group = d3.select(`#${indicatorGroupID}`);
  if (group.empty()) return;
  group.attr("opacity", show ? 1 : 0);
  if (!show || !date) return;
  const dateElements = parseDate(date);
  // update line position
  group
    .transition()
    .duration(duration)
    .ease(d3.easeLinear)
    .attr("transform", `translate(${xPos} 0)`);
  // update date value
  group.select(`#${dayGroupID}`).text(dateElements[2]);
  group.select(`#${monthGroupID}`).text(getMonthName(dateElements[1]));
};
