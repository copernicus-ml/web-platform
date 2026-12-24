import z from "zod";
import { DATA_URL, processResponse } from "./shared";

// market pct changes

export const rankMethods = ["highest", "lowest"] as const;
export type RankMethod = (typeof rankMethods)[number];

export const rankPeriods = ["1day", "5days", "10days", "20days"] as const;
export type RankPeriod = (typeof rankPeriods)[number];

const StockPctRecord = z
  .object({
    symbol: z.string(),
    company_name: z.string(),
    pct_change: z.float32(),
  })
  .transform(({ company_name, pct_change, ...input }) => ({
    companyName: company_name,
    pctChange: pct_change,
    ...input,
  }));

const SubIndustryWithStocksSchema = z
  .object({
    sub_industry: z.string(),
    pct_change: z.float32(),
    stocks: z.array(StockPctRecord),
  })
  .transform(({ sub_industry, pct_change, ...input }) => ({
    subIndustry: sub_industry,
    pctChange: pct_change,
    ...input,
  }));
export type SubIndustryWithStocks = z.infer<typeof SubIndustryWithStocksSchema>;
const SubIndustryRanksResponseSchema = z.array(SubIndustryWithStocksSchema);
type SubIndustryRanksResponse = z.infer<typeof SubIndustryRanksResponseSchema>;

const TrendingStocksSchema = z.array(StockPctRecord);
export type TrendingStocks = z.infer<typeof TrendingStocksSchema>;

export const getTrendingStocks = async (authToken: string, signal?: AbortSignal) => {
  const url = new URL(`data/market/trending`, DATA_URL);
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<TrendingStocks>(response, TrendingStocksSchema);
};

export const getSubIndustryRank = async (
  authToken: string,
  method: RankMethod,
  rankKey: RankPeriod,
  signal?: AbortSignal,
) => {
  const url = new URL(`data/market/ranks?method=${method}&rankkey=${rankKey}`, DATA_URL);
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<SubIndustryRanksResponse>(
    response,
    SubIndustryRanksResponseSchema,
  );
};
