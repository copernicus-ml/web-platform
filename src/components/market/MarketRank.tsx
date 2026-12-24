import { marketRankRouteAPI } from "@/routes/market.rank";
import { Button, Content, Header, Section, Selections } from "../ui/Section";
import { rankMethods, rankPeriods } from "@/apis";
import { useTranslation } from "react-i18next";
import SubIndustryCard from "@/components/market/SubIndustryCard";
import StocksTable from "./StocksTable";

export default function MarketRank() {
  const { t } = useTranslation("market");
  const { industryRanks, stockRanks } = marketRankRouteAPI.useLoaderData();
  const { rankkey, method } = marketRankRouteAPI.useSearch();
  const navigate = marketRankRouteAPI.useNavigate();
  return (
    <div className="flex flex-col divide-y h-full">
      <p className="text-sm py-1 px-4 text-center md:text-start">
        {t("ui.tradingDate")}: {stockRanks.date}
      </p>
      <Section className="flex-1 flex flex-col">
        <Header className="sm:gap-10 justify-between sm:justify-end">
          <Selections className="sm:border-x border-r">
            {rankMethods.map((methodOpt) => (
              <Button
                key={`market-method-${methodOpt}`}
                active={method === methodOpt}
                className="sm:min-w-24 min-w-18"
                onClick={() =>
                  navigate({
                    to: ".",
                    search: (prev) => ({ ...prev, method: methodOpt }),
                  })
                }
              >
                {t(`controls.${methodOpt}`)}
              </Button>
            ))}
          </Selections>
          <Selections className="border-l">
            {rankPeriods.map((period) => (
              <Button
                key={`market-rankkey-${period}`}
                active={rankkey === period}
                className="sm:min-w-14 min-w-10"
                onClick={() =>
                  navigate({ to: ".", search: (prev) => ({ ...prev, rankkey: period }) })
                }
              >
                {t(`controls.${period}`)}
              </Button>
            ))}
          </Selections>
        </Header>
        <Content className="flex-1">
          <div className="h-full flex flex-col divide-y">
            <div className="flex-1/3 flex divide-x overflow-x-auto">
              {industryRanks.map((rankData) => (
                <SubIndustryCard
                  key={`market-rank-${rankData.subIndustry}`}
                  subIndustryData={rankData}
                />
              ))}
            </div>
            <Header className="justify-start h-6">
              <p className="px-4 text-sm">{t("ui.stockList")}</p>
            </Header>
            <div className="flex-2/3 pb-5">
              <StocksTable stocks={stockRanks.stocks} />
            </div>
          </div>
        </Content>
      </Section>
    </div>
  );
}
