import { cn, digitToPercent } from "@/lib/utils";
import { modelRouteAPI } from "@/routes/model";
import { useTranslation } from "react-i18next";

const statFields = [
  "anualizedReturn",
  "totalReturn",
  "maxDrawdown",
  "anualizedVolatility",
] as const;
const segmentFields = ["trainSegment", "validateSegment", "backtestSegment"] as const;

export default function ModelInfo() {
  const { t } = useTranslation("model");
  const { info } = modelRouteAPI.useLoaderData();
  return (
    <div className="divide-y divide-frame divide-dashed ">
      <div className="flex h-18 px-4 items-center w-full justify-between">
        <div className="flex flex-col">
          <div className="flex items-baseline gap-4">
            <h1 className="text-xl font-semibold">{t(`info.${info.experiment}`)}</h1>
            <p className="text-sm text-accent-500">
              {t(`info.run_id`)}: {info.trainRunID}
            </p>
          </div>
          <div className="flex gap-3 text-sm text-accent-500">
            <p>{`${t("info.strategy")}: T${info.strategy.exitOffset - info.strategy.entryOffset} + Top ${info.strategy.topK}`}</p>
            <p>{`${t("info.buy")}: T+${info.strategy.entryOffset} ${t("info.open")}`}</p>
            <p>{`${t("info.sell")}: T+${info.strategy.exitOffset} ${t("info.open")}`}</p>
          </div>
        </div>
        <div className="flex">
          {statFields.map((field) => (
            <div
              key={`model-info-${field}`}
              className="flex flex-col justify-center items-center w-26 h-full"
            >
              <p className="text-xs text-accent-400">{t(`info.${field}`)}</p>
              <h2
                className={cn(
                  "text-xl font-semibold",
                  info.summary[field] > 0 ? "text-price-up" : "text-price-down",
                  field === "anualizedVolatility" && "text-accent-500",
                )}
              >
                {digitToPercent(info.summary[field])}
              </h2>
            </div>
          ))}
        </div>
      </div>
      <div className="flex text-xs px-4 items-center divide-x divide-frame divide-dashed">
        {segmentFields.map((field) => (
          <div
            key={`info-segment-${field}`}
            className="flex-1 flex flex-wrap items-center justify-center gap-x-2 py-1.5"
          >
            <p>{t(`info.${field}`)}</p>
            <p>{info[field].join(" - ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
