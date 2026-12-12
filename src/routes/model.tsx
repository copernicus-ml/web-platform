import z from "zod";
import { ModelTypeSchema } from "@/apis";
import { createFileRoute, getRouteApi, redirect } from "@tanstack/react-router";
import { backtestReportQuery, modelInfoQuery } from "@/queries/model";
import { addFlashToast } from "@/components/ui/FlashToast";
import ModelInfo from "@/components/model/ModelInfo";
import BacktestReport from "@/components/model/BacktestReport";
import TradeHistory from "@/components/model/TradeHistory";
import ModelOutput from "@/components/model/ModelOutput";

const ModelSearchSchema = z.object({
  type: ModelTypeSchema.catch("main"),
});

export const Route = createFileRoute("/model")({
  validateSearch: ModelSearchSchema,
  loaderDeps: ({ search }) => ({ type: search.type }),
  loader: async ({ context, deps }) => {
    const token = await context.auth.getToken();
    if (!token) {
      throw redirect({
        to: "/signin",
        search: { redirect: location.href },
        replace: true,
      });
    }
    try {
      const [info, report] = await Promise.all([
        context.queryClient.query(modelInfoQuery(deps.type, token)),
        context.queryClient.query(backtestReportQuery(deps.type, token)),
      ]);
      return { info, report };
    } catch (error) {
      addFlashToast({
        title: "Failed to get data",
        description: String(error),
        type: "error",
        timeout: 3000,
      });
      throw redirect({ to: "/stocks" }); // redirect to the stocks page
    }
  },
  component: ModelDashboard,
});

export const modelRouteAPI = getRouteApi("/model");

function ModelDashboard() {
  return (
    <div className="w-full h-full flex flex-col divide-y divide-frame divide-dashed">
      <ModelInfo />
      <div className="flex w-full flex-1 divide-x divide-frame divide-dashed">
        <ModelOutput />
        <div className="h-full flex-1 flex flex-col divide-y divide-frame divide-dashed min-w-0">
          <BacktestReport />
          <TradeHistory />
        </div>
      </div>
    </div>
  );
}
