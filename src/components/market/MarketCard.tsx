import type { SubIndustryWithStocks } from "@/apis";
import { cn, digitToPercent } from "@/lib/utils";

type MarketCardProps = {
  subIndustryData: SubIndustryWithStocks;
};

export default function MarketCard({ subIndustryData }: MarketCardProps) {
  const { subIndustry, pctChange, stocks } = subIndustryData;
  const upPercent =
    stocks.filter((stockData) => stockData.pctChange >= 0).length / stocks.length;
  return (
    <div className="flex flex-col gap-1.5 py-2 md:w-[calc(25%)] xl:w-[calc(20%)] w-[calc(50%)]">
      <div className="px-4 space-y-1">
        <h2 className="text-sm truncate font-semibold">{subIndustry}</h2>
        <h2
          className={cn(
            "text-lg font-semibold",
            pctChange >= 0 ? "text-price-up" : "text-price-down",
          )}
        >
          {digitToPercent(pctChange, 2, true)}
        </h2>
      </div>
      <progress
        value={upPercent}
        max={1.0}
        className={cn(
          "w-full bg-price-down h-1",
          "[&::-webkit-progress-bar]:bg-price-down [&::-webkit-progress-value]:bg-price-up",
        )}
      />
      <div className="flex-1 flex flex-col overflow-y-auto px-4 text-sm gap-1">
        {stocks.map((stockData) => (
          <div key={`stock-card-${stockData.symbol}`} className="flex justify-between">
            <p className="truncate">{stockData.companyName}</p>
            <p
              className={cn(
                "font-semibold",
                stockData.pctChange < 0 ? "text-price-down" : "text-price-up",
              )}
            >
              {digitToPercent(stockData.pctChange)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
