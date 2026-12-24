import { getTrendingStocks } from "@/apis";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useRouteContext } from "@tanstack/react-router";

export const useTrendingStocksQuery = () => {
  const getToken = useRouteContext({
    from: "__root__",
    select: (context) => context.auth.getToken,
  });
  return useQuery({
    queryKey: ["market", "stock-trending"],
    queryFn: async ({ signal }) => {
      const authToken = await getToken();
      if (!authToken) throw "missing auth token";
      return getTrendingStocks(authToken, signal);
    },
    staleTime: Infinity,
    placeholderData: keepPreviousData,
  });
};
