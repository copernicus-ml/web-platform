import { z } from "@/lib/zod";
import { DATA_URL, processResponse } from "@/apis/shared";

const StockListSchema = z.array(z.array(z.string()));
type StockList = z.infer<typeof StockListSchema>;
export const getStockList = async (authToken: string, signal?: AbortSignal) => {
  const url = new URL(`data/stock/list`, DATA_URL);
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
    signal,
  });
  return processResponse<StockList>(response, StockListSchema);
};
