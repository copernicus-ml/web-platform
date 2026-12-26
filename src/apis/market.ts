import { z } from "@/lib/zod";
import { DATA_URL, processResponse } from "./shared";

// market pct changes

export const rankMethods = ["highest", "lowest"] as const;
export type RankMethod = (typeof rankMethods)[number];

export const rankPeriods = ["1day", "5days", "10days", "20days"] as const;
export type RankPeriod = (typeof rankPeriods)[number];

const StockPctRecord = z.pipe(
  z.object({
    symbol: z.string(),
    company_name: z.string(),
    pct_change: z.float32(),
  }),
  z.transform(({ company_name, pct_change, ...input }) => ({
    companyName: company_name,
    pctChange: pct_change,
    ...input,
  })),
);

const SubIndustryWithStocksSchema = z.pipe(
  z.object({
    sub_industry: z.string(),
    pct_change: z.float32(),
    stocks: z.array(StockPctRecord),
  }),
  z.transform(({ sub_industry, pct_change, ...input }) => ({
    subIndustry: sub_industry,
    pctChange: pct_change,
    ...input,
  })),
);
export type SubIndustryWithStocks = z.infer<typeof SubIndustryWithStocksSchema>;
const SubIndustryRanksResponseSchema = z.array(SubIndustryWithStocksSchema);
type SubIndustryRanksResponse = z.infer<typeof SubIndustryRanksResponseSchema>;

const TrendingStocksSchema = z.array(StockPctRecord);
export type TrendingStocks = z.infer<typeof TrendingStocksSchema>;

const StockRankRecordSchema = z.pipe(
  z.object({
    symbol: z.string(),
    company_name: z.string(),
    sector: z.string(),
    sub_industry: z.string(),
    pct_1d: z.float32(),
    pct_5d: z.float32(),
    pct_10d: z.float32(),
    pct_20d: z.float32(),
  }),
  z.transform(
    ({ pct_1d, pct_5d, pct_10d, pct_20d, company_name, sub_industry, ...input }) => ({
      companyName: company_name,
      subIndustry: sub_industry,
      pct1d: pct_1d,
      pct5d: pct_5d,
      pct10d: pct_10d,
      pct20d: pct_20d,
      ...input,
    }),
  ),
);

const StockRankResponseSchema = z.object({
  date: z.string(),
  stocks: z.array(StockRankRecordSchema),
});

export type StockRankRecord = z.infer<typeof StockRankRecordSchema>;
type StockRankResponse = z.infer<typeof StockRankResponseSchema>;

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
  const url = new URL(
    `data/market/ranks/subindustry?method=${method}&rankkey=${rankKey}`,
    DATA_URL,
  );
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

export const getStockRanks = async (
  authToken: string,
  method: RankMethod,
  rankKey: RankPeriod,
  signal?: AbortSignal,
) => {
  const url = new URL(
    `data/market/ranks/stocks?method=${method}&rankkey=${rankKey}`,
    DATA_URL,
  );
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<StockRankResponse>(response, StockRankResponseSchema);
};
