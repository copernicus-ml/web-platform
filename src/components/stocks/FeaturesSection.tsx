import { FeatureSubplots } from "@/apis";
import { Section, Header, Selections, Content, Button } from "@/components/ui/Section";
import StockFeaturePlot from "@stocks/plot/StockFeaturePlot";
import { usePlotSize } from "@/hooks/usePlotSize";
import { useTranslation } from "react-i18next";
import DEMAPeriodSelector from "@stocks/plot/dema/DEMAWindowSelector";
import { stockRouteAPI } from "@/routes/stocks.$symbol";
import { useEffect, useState } from "react";
import StockFeatureLegends from "@stocks/plot/StockFeatureLegends";

type FeaturesSectionProps = {} & React.ComponentPropsWithoutRef<"div">;

export default function FeaturesSection({ ...props }: FeaturesSectionProps) {
  const { t } = useTranslation("stocks");
  const featureGroup = stockRouteAPI.useSearch({
    select: (search) => search.group,
  });
  const featureSubplots = FeatureSubplots[featureGroup];
  const [currSubplot, setCurrSubplot] = useState<string>(featureSubplots[0]);
  const { plotSize, plotContainerRef } = usePlotSize();

  const handleResetSubplot = () => {
    if (currSubplot !== featureSubplots[0]) {
      setCurrSubplot(featureSubplots[0]);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    handleResetSubplot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [featureGroup]);

  return (
    <Section {...props}>
      <Header>
        <div className="flex gap-6">
          {featureGroup === "dema" && <DEMAPeriodSelector />}
          <Selections className="border-l h-6">
            {FeatureSubplots[featureGroup].map((subPlotName) => (
              <Button
                key={`${featureGroup}-${subPlotName}`}
                active={subPlotName === currSubplot}
                className="min-w-28"
                onClick={() => setCurrSubplot(subPlotName)}
              >
                {t(`subPlotName.${subPlotName}`)}
              </Button>
            ))}
          </Selections>
        </div>
      </Header>
      <Content className="flex-1">
        <div className="h-full flex flex-col">
          <div className="flex-1" ref={plotContainerRef}>
            <StockFeaturePlot
              featureGroup={featureGroup}
              featureSubPlot={currSubplot}
              width={plotSize.width}
              height={plotSize.height}
            />
          </div>
          <div>
            <StockFeatureLegends
              featureGroup={featureGroup}
              featureSubPlot={currSubplot}
            />
          </div>
        </div>
      </Content>
    </Section>
  );
}
