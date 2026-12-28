import { cn, digitToPercent } from "@/lib/utils";
import { useGetUserWatchlistQuery } from "@/queries/user_hooks";
import { useTranslation } from "react-i18next";

export type StockWatchlistProps = {
  selectStock: (symbol: string) => void;
};

export default function StockWatchlist({ selectStock }: StockWatchlistProps) {
  const { t } = useTranslation("stocks");
  const { data: watchlist, isPending } = useGetUserWatchlistQuery();
  const sortedList = watchlist?.sort((a, b) => b.createdAt - a.createdAt);
  return (
    <div className="flex flex-col border-t border-frame border-dashed">
      <p className="text-center text-sm py-1 border-b border-dashed border-frame bg-accent-100">
        {t("ui.watchlist")}
      </p>
      <div className="px-1 py-2 min-h-42 max-h-96 overflow-y-auto">
        {sortedList &&
          sortedList.map((item) => (
            <button
              key={`stock-watchlist-${item.symbol}`}
              className="w-full flex justify-between items-center text-sm py-1 px-2.5 font-semibold hover:bg-accent-100"
              onMouseDown={() => selectStock(item.symbol)}
            >
              <p>{item.symbol}</p>
              <p className={cn(item.pct >= 0 ? "text-price-up" : "text-price-down")}>
                {digitToPercent(item.pct, 2, true)}
              </p>
            </button>
          ))}
        {!isPending && sortedList?.length === 0 && (
          <div className="h-full flex flex-col justify-center">
            <p className="text-center text-sm text-accent-400">
              {t("ui.watchlistEmpty")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
