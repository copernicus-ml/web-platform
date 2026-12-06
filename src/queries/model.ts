import { getModelInfo, type ModelType } from "@/apis";
import { queryOptions } from "@tanstack/react-query";

export const modelInfoQuery = (modelType: ModelType, authToken: string) => {
  return queryOptions({
    queryKey: ["model", "info", modelType],
    queryFn: async ({ signal }) => {
      return getModelInfo(modelType, authToken, signal);
    },
    staleTime: Infinity,
  });
};
