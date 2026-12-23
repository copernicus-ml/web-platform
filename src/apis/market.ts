import z from "zod";
import { DATA_URL, processResponse } from "./shared";

const StockPctChangeSchema = z
  .object({
    symbol: z.string(),
    company_name: z.string().default(""),
    sub_industry: z.string(),
    pct_change_1d: z.float32(),
    pct_change_5d: z.float32(),
    pct_change_10d: z.float32(),
    pct_change_20d: z.float32(),
    pct_change_60d: z.float32(),
  })
  .transform((input) => ({
    symbol: input.symbol,
    companyName: input.company_name,
    subIndustry: input.sub_industry,
    pct1d: input.pct_change_1d,
    pct5d: input.pct_change_5d,
    pct10d: input.pct_change_10d,
    pct20d: input.pct_change_20d,
    pct60d: input.pct_change_60d,
  }));
export type StockPctChange = z.infer<typeof StockPctChangeSchema>;

const StockPctChangeResponseSchema = z.array(StockPctChangeSchema);
type StockPctChangeResponse = z.infer<typeof StockPctChangeResponseSchema>;

export const marketRankScopes = ["stockpct", "industrypct"] as const;
export type MarketRankScope = (typeof marketRankScopes)[number];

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

export const getStockPctChange = async (authToken: string, signal?: AbortSignal) => {
  const url = new URL(`data/market/analysis?scope=stockpct`, DATA_URL);
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<StockPctChangeResponse>(response, StockPctChangeResponseSchema);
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
