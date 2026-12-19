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
    <div className="sm:divide-y">
      <div className="flex flex-col gap-2 md:gap-0 sm:flex-row min-h-17 px-4 items-center w-full justify-between py-2 md:py-0">
        <div className="flex flex-col md:items-start items-center">
          <h1 className="text-lg md:text-xl font-semibold">
            {t(`info.${info.experiment}`)}
          </h1>
          <p className="text-xs text-accent-500">
            {t(`info.run_id`)}: {info.trainRunID}
          </p>
        </div>
        <div className="flex">
          {statFields.map((field) => (
            <div
              key={`model-info-${field}`}
              className="flex flex-col justify-center items-center w-22 md:w-26 h-full"
            >
              <p className="text-xs text-accent-400 text-nowrap">{t(`info.${field}`)}</p>
              <h2
                className={cn(
                  "text-lg md:text-xl font-semibold",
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
      <div className="sm:flex text-xs px-4 items-center divide-x hidden">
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
