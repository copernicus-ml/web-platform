import { marketRankRouteAPI } from "@/routes/market.rank";
import MarketCard from "@/components/market/MarketCard";

export default function MarketRank() {
  const { industryRanks } = marketRankRouteAPI.useLoaderData();
  return (
    <div className="w-full h-full flex flex-wrap divide-x divide-y">
      {industryRanks.map((rankData) => (
        <MarketCard
          key={`market-rank-${rankData.subIndustry}`}
          subIndustryData={rankData}
        />
      ))}
    </div>
  );
}
