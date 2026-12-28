import { z } from "zod/mini";
import { DATA_URL, processResponse } from "./shared";

export const MAX_WATCHLIST_SIZE = 30;

const WatchListItemSchema = z.pipe(
  z.object({
    symbol: z.string(),
    created_at: z.number(),
    pct: z.float32(),
  }),
  z.transform(({ created_at, ...input }) => ({
    createdAt: created_at,
    ...input,
  })),
);

const GetWatchlistResponseSchema = z.array(WatchListItemSchema);
export type WatchlistItem = z.infer<typeof WatchListItemSchema>;
export type GetWatchlistResponse = z.infer<typeof GetWatchlistResponseSchema>;

export const addToWatchlist = async (symbol: string, authToken: string) => {
  const url = new URL(`user/watchlist`, DATA_URL);
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify({ symbol: symbol }),
  });
  return processResponse<WatchlistItem | null>(response, z.nullable(WatchListItemSchema));
};

export const getWatchlist = async (authToken: string, signal?: AbortSignal) => {
  const url = new URL(`user/watchlist`, DATA_URL);
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<GetWatchlistResponse>(response, GetWatchlistResponseSchema);
};

export const removeFromWatchlist = async (symbol: string, authToken: string) => {
  const url = new URL(`user/watchlist?symbol=${symbol}`, DATA_URL);
  const response = await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });
  return processResponse<string>(response, z.string());
};
