import {
  getStockFeatures,
  getStockInfo,
  getStockList,
  getStockPrices,
  type DataWindowOpt,
  type FeatureGroupOpt,
  getStockPctChange,
  getSubIndustryRank,
  type RankMethod,
  type RankPeriod,
} from "@/apis";
import { queryOptions } from "@tanstack/react-query";

export const stockInfoQuery = (symbol: string, authToken: string) => {
  return queryOptions({
    queryKey: ["stock", symbol, "info"],
    queryFn: async ({ signal }) => {
      return getStockInfo(symbol, authToken, signal);
    },
    staleTime: Infinity,
  });
};

export const stockPriceQuery = (
  symbol: string,
  window: DataWindowOpt,
  authToken: string,
) => {
  return queryOptions({
    queryKey: ["stock", symbol, "prices", window],
    queryFn: async ({ signal }) => {
      return getStockPrices(symbol, window, authToken, signal);
    },
    staleTime: Infinity,
  });
};

export const stockFeatureQuery = (
  symbol: string,
  window: DataWindowOpt,
  featureGroup: FeatureGroupOpt,
  authToken: string,
) => {
  return queryOptions({
    queryKey: ["stock", symbol, "features", window, featureGroup],
    queryFn: ({ signal }) =>
      getStockFeatures(symbol, window, featureGroup, authToken, signal),
    staleTime: Infinity,
  });
};

export const stockListQuery = (authToken: string) => {
  return queryOptions({
    queryKey: ["stock", "list"],
    queryFn: ({ signal }) => getStockList(authToken, signal),
    staleTime: Infinity,
  });
};

export const stockPctChangeQuery = (authToken: string) => {
  return queryOptions({
    queryKey: ["market", "stockpct"],
    queryFn: ({ signal }) => getStockPctChange(authToken, signal),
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
