import React, { useState } from "react";
import { stockRouteAPI, type StockSearchSchema } from "@/routes/stocks.$symbol";
import SearchIcon from "@/components/icons/SearchIcon";
import { cn } from "@/lib/utils";
import StockTrending from "@stocks/StockTrending";
import { useTranslation } from "react-i18next";
import StockWatchlist from "./StockWatchlist";

export const STOCK_PICKER_ID = "stocks-picker";

export const toggleStockPicker = () => {
  const sidebar = document.getElementById(STOCK_PICKER_ID);
  if (!sidebar) return;
  sidebar.dataset.visible = sidebar.dataset.visible === "true" ? "false" : "true";
};

const hideStockPicker = () => {
  const sidebar = document.getElementById(STOCK_PICKER_ID);
  if (!sidebar) return;
  sidebar.dataset.visible = "false";
};

export default function StockPicker() {
  const { t } = useTranslation("stocks");
  const [keyword, setKeyword] = useState<string>("");
  const [expand, setExpand] = useState<boolean>(false);

  const updateKeyword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.target.value.trimStart());
  };

  const stockList = stockRouteAPI.useLoaderData({
    select: (loaderData) => loaderData.list,
  });
  const { symbol: currSymbol } = stockRouteAPI.useParams();
  const navigate = stockRouteAPI.useNavigate();

  const filteredList = stockList.filter((item) => {
    let [symbol, name] = item;
    symbol = symbol.toLowerCase();
    name = name.toLowerCase();
    const prefix = keyword.toLowerCase();
    return symbol.startsWith(prefix) || name.startsWith(prefix);
  });

  const selectStock = (symbol: string) => {
    navigate({
      to: ".",
      params: { symbol: symbol },
      search: (previous) => previous as StockSearchSchema,
    });
  };

  return (
    <>
      <div
        id={STOCK_PICKER_ID}
        className={cn(
          "absolute peer top-0 left-0 h-full min-w-60 flex flex-col transition-transform duration-100",
          "-translate-x-full bg-background z-30 lg:static lg:translate-x-0 lg:data-[visible=true]:shadow-none",
          "data-[visible=true]:translate-x-0 data-[visible=true]:shadow-2xl",
        )}
      >
        <div className="w-full flex items-center gap-1 px-2 h-10">
          <SearchIcon className="w-4 min-w-4 stroke-accent-500" />
          <input
            name={"stock search"}
            value={keyword}
            onChange={updateKeyword}
            onFocus={() => setExpand(true)}
            onBlur={() => setExpand(false)}
            className="py-1 px-2 focus-visible:outline-0 text-[16px] placeholder:text-sm md:text-sm flex-1"
            autoComplete="off"
            placeholder={t(`ui.searchPlaceholder`)}
          />
        </div>
        <div
          className={cn(
            "px-1 transition-all duration-100",
            expand
              ? "max-h-100 overflow-auto border-t border-frame border-dashed pt-2 pb-4"
              : "h-0",
          )}
        >
          <div className="overflow-y-auto text-sm">
            {expand &&
              filteredList.length > 0 &&
              filteredList.map((item) => (
                <button
                  key={`search-item-${item[0]}`}
                  className={cn(
                    "w-full flex text-left py-1 hover:bg-accent-100 px-2.5 items-center",
                    item[0].toLowerCase() === currSymbol.toLowerCase() && "bg-accent-200",
                  )}
                  onMouseDown={(e) => {
                    e.stopPropagation();
                    selectStock(item[0]);
                    setExpand(false);
                  }}
                >
                  <p className="flex-1 font-semibold">{item[0]}</p>
                  <p className="flex-3 text-xs text-accent-500">{item[1]}</p>
                </button>
              ))}
            {expand && filteredList.length === 0 && (
              <p className="text-center min-h-10">{t("ui.noResult")}</p>
            )}
          </div>
        </div>
        <StockWatchlist selectStock={selectStock} />
        <StockTrending currSymbol={currSymbol} selectStock={selectStock} />
      </div>
      <div
        className="absolute z-20 left-0 top-0 w-full h-full hidden peer-data-[visible=true]:block lg:peer-data-[visible=true]:hidden backdrop-blur-[2px]"
        onClick={hideStockPicker}
      />
    </>
  );
}
