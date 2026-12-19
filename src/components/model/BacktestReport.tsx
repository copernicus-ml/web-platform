import { usePlotSize } from "@/hooks/usePlotSize";
// import { modelRouteAPI } from "@/routes/model";
import NavTrend from "./plot/NavTrend";
import { Content, Section, Header, Selections, Button } from "@/components/ui/Section";
import { useState } from "react";
import IC from "./plot/IC";
import { modelRouteAPI } from "@/routes/model";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

export default function BacktestReport() {
  const { t } = useTranslation("model");
  const { plotSize, plotContainerRef } = usePlotSize();
  const { meanIC, meanRankIC } = modelRouteAPI.useLoaderData({
    select: (loaderData) => loaderData.info.summary,
  });
  const [currPlot, setCurrPlot] = useState<"nav" | "ic">("nav");
  const height = Math.max(plotSize.height - 24 * 2 - 4, 0);
  return (
    <Section ref={plotContainerRef} className="w-full flex-1">
      <Header className={cn(currPlot === "ic" && "justify-between")}>
        {currPlot == "ic" && (
          <div className="flex text-xs gap-4 pl-4">
            <p className="space-x-1">
              <span className="text-accent-500">{t("plot.meanIC")}:</span>
              <span className="font-semibold">{meanIC.toFixed(3)}</span>
            </p>
            <p className="space-x-1">
              <span className="text-accent-500">{t("plot.meanRankIC")}:</span>
              <span className="font-semibold">{meanRankIC.toFixed(3)}</span>
            </p>
          </div>
        )}
        <Selections className="border-l border-frame border-dashed">
          <Button
            className="md:min-w-20 min-w-16"
            onClick={() => setCurrPlot("nav")}
            active={currPlot === "nav"}
          >
            {t("plot.nav")}
          </Button>
          <Button
            className="md:min-w-20 min-w-16"
            onClick={() => setCurrPlot("ic")}
            active={currPlot === "ic"}
          >
            {t("plot.ic")}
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
