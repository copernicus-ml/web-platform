import type { Prediction } from "@/apis";
import { cn } from "@/lib/utils";
import { usePredictionsQuery } from "@/queries/model_hooks";
import { modelRouteAPI } from "@/routes/model";
import { useNavigate } from "@tanstack/react-router";
import clsx from "clsx";
import { useTranslation } from "react-i18next";

export const MODEL_OUTPUT_ID = "model_output";

export const toggleModelOutput = () => {
  const sidebar = document.getElementById(MODEL_OUTPUT_ID);
  if (!sidebar) return;
  sidebar.dataset.visible = sidebar.dataset.visible === "true" ? "false" : "true";
};

const hideModelOutput = () => {
  const sidebar = document.getElementById(MODEL_OUTPUT_ID);
  if (!sidebar) return;
  sidebar.dataset.visible = "false";
};

const styles = {
  strategyLine: clsx("flex text-sm justify-between"),
};

export default function ModelOutput() {
  const { t } = useTranslation("model");
  const navigate = useNavigate();
  const strategy = modelRouteAPI.useLoaderData({
    select: (loaderData) => loaderData.info.strategy,
  });
  const { data } = usePredictionsQuery("main");
  // organize data into {signalDate: Prediction} object
  let signalDates: string[] = [];
  const organizedPredictions: Record<string, Prediction[]> = {};
  data?.forEach((prediction) => {
    const signalDate = prediction.signalDate;
    if (!signalDates.includes(signalDate)) signalDates.push(signalDate);
    if (signalDate in organizedPredictions) {
      organizedPredictions[signalDate].push(prediction);
    } else {
      organizedPredictions[signalDate] = [prediction];
    }
  });
  signalDates = signalDates.sort((a, b) => b.localeCompare(a));

  return (
    <>
      <div
        id={MODEL_OUTPUT_ID}
        className={cn(
          "max-w-64 peer divide-y flex flex-col absolute top-0 left-0 bg-background z-20 -translate-x-full",
          "transition-transform duration-100 h-full",
          "data-[visible=true]:translate-x-0  data-[visible=true]:shadow-2xl md:data-[visible=true]:shadow-none",
          "md:static md:translate-0",
        )}
      >
        {/* strategy section */}
        <h2 className="py-1 text-sm text-center bg-accent-100">{t("info.strategy")}</h2>
        <div className="px-3 py-2 flex flex-col gap-1">
          <div className={styles.strategyLine}>
            <p>{t("info.selections")}</p>
            <p>Top {strategy.topK}</p>
          </div>
          <div className={styles.strategyLine}>
            <p>{t("info.buy")}</p>
            <p>
              T+{strategy.entryOffset} {t("info.open")}
            </p>
          </div>
          <div className={styles.strategyLine}>
            <p>{t("info.sell")}</p>
            <p>
              T+{strategy.exitOffset} {t("info.open")}
            </p>
          </div>
          <div className={styles.strategyLine}>
            <p>{t("info.hold")}</p>
            <p>
              {strategy.exitOffset - strategy.entryOffset} {t("info.days")}
            </p>
          </div>
          <div className="text-xs text-accent-400 mt-2">
            <p>{t("info.tFootNote")}</p>
          </div>
        </div>
        {/* model signal section */}
        <h2 className="py-1 text-sm text-center bg-accent-100">
          {t("info.model_signal")}
        </h2>
        <div className="flex flex-col flex-1 overflow-auto divide-y">
          {signalDates.map((date) => (
            <div
              key={`prediction-${date}`}
              className="px-4 py-2 flex flex-col gap-1 min-h-fit"
            >
              {/* signal card */}
              <div className="text-xs font-semibold flex gap-3">
                <p className="text-price-down">
                  {t("info.buy")}: {organizedPredictions[date][0].entryDate}
                </p>
                <p className="text-blue">
                  {t("info.sell")}: {organizedPredictions[date][0].exitDate}
                </p>
              </div>
              <div>
                <div className="flex justify-between items-center text-sm text-accent-400 pb-1">
                  <p>{t("table.instrument")}</p>
                  <p>{t("table.score")}</p>
                </div>
                {organizedPredictions[date].map((prediction) => (
                  <div
                    key={`prediction-${date}-${prediction.instrument}`}
                    className="flex justify-between items-center text-sm hover:underline hover:cursor-pointer"
                    onClick={() => navigate({ to: `/stocks/${prediction.instrument}` })}
                  >
                    <p className="font-semibold">{prediction.instrument}</p>
                    <p>{(prediction.score * 100).toFixed(3)}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        className="absolute z-10 left-0 top-0 w-full h-full hidden peer-data-[visible=true]:block md:peer-data-[visible=true]:hidden backdrop-blur-[2px]"
        onClick={hideModelOutput}
      />
    </>
  );
}
