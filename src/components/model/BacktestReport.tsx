import { usePlotSize } from "@/hooks/usePlotSize";
// import { modelRouteAPI } from "@/routes/model";
import NavTrend from "./plot/NavTrend";
import { Content, Section, Header, Selections, Button } from "@/components/ui/Section";
import { useState } from "react";
import IC from "./plot/IC";

export default function BacktestReport() {
  const { plotSize, plotContainerRef } = usePlotSize();
  const [currPlot, setCurrPlot] = useState<"nav" | "ic">("nav");
  const height = Math.max(plotSize.height - 24 * 2 - 4, 0);
  return (
    <Section ref={plotContainerRef} className="w-full flex-1">
      <Header>
        <Selections className="border-l border-frame border-dashed">
          <Button
            className="min-w-20"
            onClick={() => setCurrPlot("nav")}
            active={currPlot === "nav"}
          >
            Growth
          </Button>
          <Button
            className="min-w-24"
            onClick={() => setCurrPlot("ic")}
            active={currPlot === "ic"}
          >
            IC
          </Button>
        </Selections>
      </Header>
      <Content className="overflow-hidden h-full flex flex-col">
        {currPlot === "nav" ? (
          <NavTrend width={plotSize.width} height={height} />
        ) : (
          <IC width={plotSize.width} height={height} />
        )}
      </Content>
    </Section>
  );
}
