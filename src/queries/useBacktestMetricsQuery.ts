import { getBacktestMetrics, type ModelType } from "@/apis";
import { useQuery } from "@tanstack/react-query";

export function useBacktestMetricsQuery(
  getToken: () => Promise<string | null>,
  modelType: ModelType,
) {
  return useQuery({
    queryKey: ["model", "metrics", modelType],
    queryFn: async ({ signal }) => {
      const authToken = await getToken();
      if (authToken === null) {
        throw new Error("failed to auth user");
      }
      return getBacktestMetrics(modelType, authToken, signal);
    },
    staleTime: Infinity,
  });
}
