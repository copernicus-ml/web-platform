import { marketRankRouteAPI } from "@/routes/market.rank";
import MarketCard from "@/components/market/MarketCard";
import { Button, Header, Section, Selections } from "../ui/Section";
import { rankMethods, rankPeriods } from "@/apis";
import { useTranslation } from "react-i18next";

export default function MarketRank() {
  const { t } = useTranslation("market");
  const { industryRanks } = marketRankRouteAPI.useLoaderData();
  const { rankkey, method } = marketRankRouteAPI.useSearch();
  const navigate = marketRankRouteAPI.useNavigate();
  return (
    <Section>
      <Header className="sm:gap-10 justify-between sm:justify-end">
        <Selections className="sm:border-x border-r">
          {rankMethods.map((methodOpt) => (
            <Button
              key={`market-method-${methodOpt}`}
              active={method === methodOpt}
              className="sm:min-w-24 min-w-18"
              onClick={() =>
                navigate({ to: ".", search: (prev) => ({ ...prev, method: methodOpt }) })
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
      <div className="w-full h-full flex divide-x overflow-x-auto">
        {industryRanks.map((rankData) => (
          <MarketCard
            key={`market-rank-${rankData.subIndustry}`}
            subIndustryData={rankData}
          />
        ))}
      </div>
    </Section>
  );
}
