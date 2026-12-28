import { cn, digitToPercent } from "@/lib/utils";
// import { useAddToWatchlistMutation } from "@/queries/user_hooks";
import { stockRouteAPI } from "@/routes/stocks.$symbol";
import { useTranslation } from "react-i18next";
import BookmarkButton from "./BookmarkButton";

export default function StockInfo() {
  const { t } = useTranslation("industries");
  const data = stockRouteAPI.useLoaderData({ select: (loaderData) => loaderData.info });
  const isUp = data && data.pctChange >= 0;
  return (
    <div className="w-full">
      {data && (
        <div className="flex min-h-10 items-center px-4">
          <div className="flex flex-col py-2 md:items-center md:flex-row md:gap-9 md:py-0">
            <div className="flex gap-x-4 flex-wrap">
              <div className="flex items-center gap-2">
                <BookmarkButton symbol={data.symbol} isUp={isUp} />
                <div className="flex items-baseline gap-3">
                  <h2 className="font-semibold text-lg">{data.companyName}</h2>
                  <p className="text-sm">{data.symbol}</p>
                </div>
              </div>
              <div className={"flex items-center gap-3"}>
                <p
                  className={cn(
                    "font-semibold text-lg",
                    isUp ? "text-price-up" : "text-price-down",
                  )}
                >
                  ${data.price}
                </p>
                <p
                  className={cn(
                    "text-sm font-semibold px-2 text-background",
                    isUp ? "bg-price-up" : "bg-price-down",
                  )}
                >
                  {digitToPercent(data.pctChange)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-accent-500">
              <p className="xl:block hidden">{data.headquarters}</p>
              <p>{t(`sector.${data.sector}`, { defaultValue: data.sector })}</p>
              <p>
                {t(`subIndustry.${data.subIndustry}`, { defaultValue: data.subIndustry })}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
