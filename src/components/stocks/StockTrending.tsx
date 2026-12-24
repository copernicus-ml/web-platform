import { useEffect } from "react";
import { cn, digitToPercent } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { addFlashToast } from "../ui/FlashToast";
import { useTrendingStocksQuery } from "@/queries/market_hooks";

export type StockTrendingProps = {
  currSymbol: string;
  selectStock: (symbol: string) => void;
};

export default function StockTrending({ currSymbol, selectStock }: StockTrendingProps) {
  const { t } = useTranslation("stocks");
  const { data, error } = useTrendingStocksQuery();

  useEffect(() => {
    if (!error) return;
    addFlashToast({
      title: "Failed to get stock day runners",
      description: String(error),
      type: "error",
      timeout: 3000,
    });
  }, [error]);

  return (
    <div className="flex flex-col flex-1 border-t border-frame border-dashed">
      <p className="text-center text-sm py-1 border-b border-dashed border-frame bg-accent-100">
        {t("ui.trending")}
      </p>
      <div className="overflow-y-auto p-1 border-b border-dashed border-frame">
        {data &&
          data.length > 0 &&
          data.map((runner) => (
            <button
              key={`dayrunner-${runner.symbol}`}
              className={cn(
                "flex w-full justify-between items-center text-sm py-1 px-2.5 hover:bg-accent-100",
                currSymbol === runner.symbol && "bg-accent-200",
              )}
              onMouseDown={() => selectStock(runner.symbol)}
            >
              <div className="flex flex-col text-start">
                <p className="font-semibold">{runner.symbol}</p>
                <p className="text-xs text-accent-500">{runner.companyName}</p>
              </div>
              <p
                className={cn(
                  "font-semibold",
                  runner.pctChange >= 0 ? "text-price-up" : "text-price-down",
                )}
              >
                {digitToPercent(runner.pctChange, 2, true)}
              </p>
            </button>
          ))}
      </div>
    </div>
  );
}
