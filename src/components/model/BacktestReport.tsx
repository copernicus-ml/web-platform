import { usePlotSize } from "@/hooks/usePlotSize";
// import { modelRouteAPI } from "@/routes/model";
import NavTrend from "./plot/NavTrend";
import { Content, Section } from "@/components/ui/Section";

export default function BacktestReport() {
  const { plotSize, plotContainerRef } = usePlotSize();
  return (
    <Section ref={plotContainerRef} className="w-full flex-1">
      {/* <Header></Header> */}
      <Content className="overflow-hidden h-full flex flex-col">
        <NavTrend width={plotSize.width} frameHeight={plotSize.height} />
      </Content>
    </Section>
  );
}
