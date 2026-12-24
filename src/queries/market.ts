import {
  getSubIndustryRank,
  type RankMethod,
  type RankPeriod,
  getTrendingStocks,
  getStockRanks,
} from "@/apis";
import { queryOptions } from "@tanstack/react-query";

export const trendingStocksQuery = (getToken: () => Promise<string | null>) => {
  return queryOptions({
    queryKey: ["market", "stock-trending"],
    queryFn: async ({ signal }) => {
      const authToken = await getToken();
      if (!authToken) throw "missing auth token";
      return getTrendingStocks(authToken, signal);
    },
    staleTime: Infinity,
  });
};

export const industryRankQuery = (
  method: RankMethod,
  rankKey: RankPeriod,
  authToken: string,
) => {
  return queryOptions({
    queryKey: ["market", "industryrank", method, rankKey],
    queryFn: ({ signal }) => getSubIndustryRank(authToken, method, rankKey, signal),
    staleTime: Infinity,
  });
};

export const stockRanksQuery = (
  method: RankMethod,
  rankKey: RankPeriod,
  authToken: string,
) => {
  return queryOptions({
    queryKey: ["market", "stockrank", method, rankKey],
    queryFn: ({ signal }) => getStockRanks(authToken, method, rankKey, signal),
    staleTime: Infinity,
  });
};
