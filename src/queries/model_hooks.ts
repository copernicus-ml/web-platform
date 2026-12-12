import {
  getBacktestMetrics,
  getBacktestTradeHistory,
  getPredictions,
  type ModelType,
  type TradeHistoryWindowOpt,
} from "@/apis";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useRouteContext } from "@tanstack/react-router";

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

export function useBacktestTradeHistoryQuery(
  modelType: ModelType,
  window: TradeHistoryWindowOpt,
) {
  const getToken = useRouteContext({
    from: "__root__",
    select: (context) => context.auth.getToken,
  });
  return useQuery({
    queryKey: ["model", "trade_history", modelType, window],
    queryFn: async ({ signal }) => {
      const authToken = await getToken();
      if (authToken === null) {
        throw new Error("failed to auth user");
      }
      return getBacktestTradeHistory(modelType, window, authToken, signal);
    },
    staleTime: Infinity,
    placeholderData: keepPreviousData,
  });
}

export function usePredictionsQuery(modelType: ModelType) {
  const getToken = useRouteContext({
    from: "__root__",
    select: (context) => context.auth.getToken,
  });
  return useQuery({
    queryKey: ["model", "predictions", modelType],
    queryFn: async ({ signal }) => {
      const authToken = await getToken();
      if (authToken === null) {
        throw new Error("failed to auth user");
      }
      return getPredictions(modelType, authToken, signal);
    },
    staleTime: Infinity,
    placeholderData: keepPreviousData,
  });
}
