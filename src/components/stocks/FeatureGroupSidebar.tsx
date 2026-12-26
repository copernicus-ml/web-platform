import { FeatureGroups, type FeatureGroupOpt } from "@/apis";
import FeatureGroupCard from "@/components/ui/FeatureGroupCard";
import { cn } from "@/lib/utils";
import { stockRouteAPI } from "@/routes/stocks.$symbol";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import ScrollableShades from "../ui/ScrollableShades";

export const FEATURE_SIDEBAR_ID = "stocks-feature-sidebar";

export const toggleFeatureSidebar = () => {
  const sidebar = document.getElementById(FEATURE_SIDEBAR_ID);
  if (!sidebar) return;
  sidebar.dataset.visible = sidebar.dataset.visible === "true" ? "false" : "true";
};

const hideFeatureSidebar = () => {
  const sidebar = document.getElementById(FEATURE_SIDEBAR_ID);
  if (!sidebar) return;
  sidebar.dataset.visible = "false";
};

const metrics: Record<string, string[]> = {
  pricemomentum: ["ma", "maBias", "return", "upDayRatio"],
  macd: ["emaFast", "emaSlow", "diff", "dea", "hist", "gold", "dead"],
  dema: ["demaFast", "demaSlow", "demaGold", "demaDead", "spread"],
  volumemomentum: ["volume", "volumeBias", "volumeChanges", "volumeMARatio"],
  obv: ["volume", "pressure", "momentum"],
  marketactivity: [
    "turnover",
    "tradingActivityScore",
    "lowLiquidityVolatilityScore",
    "stagnantTurnoverScore",
    "amplitude",
    "amplitudeQuantile",
    "turnoverQuantile",
  ],
  volatility: ["volume", "logVolatility", "volatilityRank"],
  bollingerbands: ["bb", "mid", "bbPos", "bbWidth"],
  rsi: ["volume", "rsi"],
  kdj: ["kdjHigh9", "kdjLow9", "kdjK", "kdjD", "kdjJ"],
  cci: ["tp", "tpSma", "cci", "cciMa5"],
};

export default function FeatureGroupSidebar() {
  const { t } = useTranslation("stocks");
  const featureSelectorRef = useRef<HTMLDivElement>(null);
  const glossaryRef = useRef<HTMLDivElement>(null);
  const featureGroup = stockRouteAPI.useSearch({
    select: (search) => search.group,
  });
  const navigate = stockRouteAPI.useNavigate();

  const changeFeatureGroup = (nextFeatureGroup: FeatureGroupOpt) => {
    navigate({
      to: ".",
      search: (previous) => ({ ...previous, group: nextFeatureGroup }),
    });
  };

  return (
    <>
      <div
        className={cn(
          "absolute peer top-0 right-0 w-full h-full border-l border-dashed border-frame flex flex-col max-w-60 bg-background z-10 divide-y",
          "transition-transform duration-100 translate-x-full",
          "data-[visible=true]:translate-x-0 data-[visible=true]:shadow-2xl",
          "md:static md:translate-x-0 md:border-none md:shadow-none md:data-[visible=true]:shadow-none",
        )}
        id={FEATURE_SIDEBAR_ID}
      >
        <div className="h-8 flex justify-center items-center bg-accent-100">
          <h2 className="text-sm">{t("ui.basicfeatures")}</h2>
        </div>
        <div className="relative flex-2/3 overflow-hidden">
          <div
            ref={featureSelectorRef}
            className="h-full overflow-y-auto scrollbar-none divide-y"
          >
            {FeatureGroups.map((group) => (
              <FeatureGroupCard
                key={`sidebar-${group}`}
                featureGroup={group}
                active={featureGroup === group}
                onClick={() => changeFeatureGroup(group)}
              />
            ))}
          </div>
          <ScrollableShades targetRef={featureSelectorRef} />
        </div>
        <div className="h-8 flex justify-center items-center bg-accent-100">
          <h2 className="text-sm">{t("ui.metricsGlossary")}</h2>
        </div>
        <div className="relative flex-1/3 overflow-hidden">
          <div
            className="h-full overflow-y-auto flex flex-col pt-1 pb-2 scrollbar-none"
            ref={glossaryRef}
          >
            {(metrics[featureGroup] || []).map((metricName) => (
              <div
                key={`glossary-${metricName}`}
                className="px-2.5 space-y-1 py-2.5 min-h-auto"
              >
                <p className="text-[calc(var(--text-xs)+1px)] text-accent-500 font-semibold">
                  {t(`glossary.${metricName}`)}
                </p>
                <p className="text-xs text-accent-500 pl-1.5 border-l-2 border-accent-300">
                  {t(`glossary.${metricName}-exp`)}
                </p>
              </div>
            ))}
          </div>
          <ScrollableShades targetRef={glossaryRef} />
        </div>
      </div>
      {/* backdrop blur for sidebar on small screen */}
      <div
        className="absolute z-0 left-0 top-0 w-full h-full hidden peer-data-[visible=true]:block md:peer-data-[visible=true]:hidden backdrop-blur-[2px]"
        onClick={hideFeatureSidebar}
      />
    </>
  );
}
