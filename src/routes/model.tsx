import z from "zod";
import { ModelTypeSchema } from "@/apis";
import { createFileRoute, getRouteApi, redirect } from "@tanstack/react-router";
import { modelInfoQuery } from "@/queries/model";
import { addFlashToast } from "@/components/ui/FlashToast";
import ModelInfo from "@/components/model/ModelInfo";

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
      const [info] = await Promise.all([
        context.queryClient.query(modelInfoQuery(deps.type, token)),
      ]);
      return { info };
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
    <div>
      <ModelInfo />
    </div>
  );
}
