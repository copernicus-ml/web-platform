import type { SubIndustryWithStocks } from "@/apis";
import { cn, digitToPercent } from "@/lib/utils";
import { stockRouteAPI } from "@/routes/stocks.$symbol";

type MarketCardProps = {
  subIndustryData: SubIndustryWithStocks;
};

export default function MarketCard({ subIndustryData }: MarketCardProps) {
  const navigate = stockRouteAPI.useNavigate();
  const { subIndustry, pctChange, stocks } = subIndustryData;
  const upPercent =
    stocks.filter((stockData) => stockData.pctChange >= 0).length / stocks.length;
  return (
    <div className="flex flex-col gap-1.5 py-2 lg:min-w-[calc(19%)] md:min-w-[calc(30%)] min-w-[calc(45%)] border-b border-frame border-dashed">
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
      <div className="flex-1 flex flex-col overflow-y-auto text-sm">
        {stocks.map((stockData) => (
          <button
            key={`stock-card-${stockData.symbol}`}
            className="hover:bg-accent-200 px-4 py-0.5 flex justify-between hover:cursor-pointer"
            onClick={() =>
              navigate({
                to: ".",
                params: { symbol: stockData.symbol },
                search: { window: "60D", group: "pricemomentum" },
              })
            }
          >
            <p className="truncate">{stockData.companyName}</p>
            <p
              className={cn(
                "font-semibold",
                stockData.pctChange < 0 ? "text-price-down" : "text-price-up",
              )}
            >
              {digitToPercent(stockData.pctChange)}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
