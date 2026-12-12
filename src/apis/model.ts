import z from "zod";
import { DATA_URL, processResponse } from "./shared";

export const tradeHistoryWindows = ["30days", "60days", "120days", "all"] as const;
export type TradeHistoryWindowOpt = (typeof tradeHistoryWindows)[number];

const BacktestSummarySchema = z
  .object({
    mean_ic: z.float32(),
    mean_rank_ic: z.float32(),
    total_return: z.float32(),
    anualized_return: z.float32(),
    anualized_volatility: z.float32(),
    max_drawdown: z.float32(),
  })
  .transform((input) => ({
    meanIC: input.mean_ic,
    meanRankIC: input.mean_rank_ic,
    totalReturn: input.total_return,
    anualizedReturn: input.anualized_return,
    anualizedVolatility: input.anualized_volatility,
    maxDrawdown: input.max_drawdown,
  }));

const BacktestStrategySchema = z
  .object({
    top_k: z.int(),
    entry_offset: z.int(),
    exit_offset: z.int(),
    initial_cash: z.float32(),
    buy_cost: z.float32(),
    sell_cost: z.float32(),
  })
  .transform((input) => ({
    topK: input.top_k,
    entryOffset: input.entry_offset,
    exitOffset: input.exit_offset,
    initialCash: input.initial_cash,
    buyCost: input.buy_cost,
    sellCost: input.sell_cost,
  }));

const ModelInfoSchema = z
  .object({
    experiment: z.string(),
    training_run_id: z.string(),
    train_segment: z.array(z.string()).length(2),
    validate_segment: z.array(z.string()).length(2),
    backtest_segment: z.array(z.string()).length(2),
    strategy: BacktestStrategySchema,
    summary: BacktestSummarySchema,
  })
  .transform((input) => ({
    experiment: input.experiment,
    trainRunID: input.training_run_id,
    trainSegment: input.train_segment,
    validateSegment: input.validate_segment,
    backtestSegment: input.backtest_segment,
    strategy: input.strategy,
    summary: input.summary,
  }));

const BacktestRecordSchema = z
  .object({
    date: z.string(),
    cash: z.float32(),
    market_value: z.float32(),
    equity: z.float32(),
    transaction_cost: z.float32(),
    net_return: z.float32(),
    nav: z.float32(),
    drawdown: z.float32(),
  })
  .transform(({ market_value, transaction_cost, net_return, ...input }) => ({
    marketValue: market_value,
    transactionCost: transaction_cost,
    netReturn: net_return,
    ...input,
  }));
export type BacktestRecord = z.infer<typeof BacktestRecordSchema>;

type ModelInfo = z.infer<typeof ModelInfoSchema>;

const BacktestMetricsSchema = z
  .object({
    date: z.string(),
    ic: z.float32(),
    rank_ic: z.float32(),
  })
  .transform(({ rank_ic, ...input }) => ({
    rankIC: rank_ic,
    ...input,
  }));
export type BacktestMetrics = z.infer<typeof BacktestMetricsSchema>;

const BacktestTradeRecordSchema = z
  .object({
    date: z.string(),
    signal_date: z.string(),
    instrument: z.string(),
    side: z.string(),
    quantity: z.float32(),
    price: z.float32(),
    notional: z.float32(),
    cost: z.float32(),
  })
  .transform(({ signal_date, ...input }) => ({
    signalDate: signal_date,
    ...input,
  }));

type BacktestTradeRecord = z.infer<typeof BacktestTradeRecordSchema>;

const PredictionSchema = z
  .object({
    signal_date: z.string(),
    entry_date: z.string(),
    exit_date: z.string(),
    instrument: z.string(),
    score: z.float32(),
  })
  .transform(({ signal_date, entry_date, exit_date, ...input }) => ({
    signalDate: signal_date,
    entryDate: entry_date,
    exitDate: exit_date,
    ...input,
  }));

export type Prediction = z.infer<typeof PredictionSchema>;

export const ModelTypeSchema = z.enum(["main", "experimental"]);
export type ModelType = z.infer<typeof ModelTypeSchema>;

export const getModelInfo = async (
  modelType: ModelType,
  authToken: string,
  signal?: AbortSignal,
) => {
  const url = new URL(`model/info?type=${modelType}`, DATA_URL);
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<ModelInfo>(response, ModelInfoSchema);
};

export const getBacktestRecords = async (
  modelType: ModelType,
  authToken: string,
  signal?: AbortSignal,
) => {
  const url = new URL(`model/report?type=${modelType}`, DATA_URL);
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<BacktestRecord[]>(response, z.array(BacktestRecordSchema));
};

export const getBacktestMetrics = async (
  modelType: ModelType,
  authToken: string,
  signal?: AbortSignal,
) => {
  const url = new URL(`model/metrics?type=${modelType}`, DATA_URL);
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<BacktestMetrics[]>(response, z.array(BacktestMetricsSchema));
};

export const getBacktestTradeHistory = async (
  modelType: ModelType,
  window: TradeHistoryWindowOpt,
  authToken: string,
  signal?: AbortSignal,
) => {
  const url = new URL(`model/trades?type=${modelType}&window=${window}`, DATA_URL);
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<BacktestTradeRecord[]>(
    response,
    z.array(BacktestTradeRecordSchema),
  );
};

export const getPredictions = async (
  modelType: ModelType,
  authToken: string,
  signal?: AbortSignal,
) => {
  const url = new URL(`model/predictions?type=${modelType}`, DATA_URL);
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<Prediction[]>(response, z.array(PredictionSchema));
};
