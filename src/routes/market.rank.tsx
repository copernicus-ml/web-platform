import { rankMethods, rankPeriods } from "@/apis";
import MarketRank from "@/components/market/MarketRank";
import { industryRankQuery, stockRanksQuery } from "@/queries/market";
import { handleLoaderError } from "@/router";

import { createFileRoute, getRouteApi, redirect } from "@tanstack/react-router";
import { z } from "@/lib/zod";

const RankSearchSchema = z.object({
  method: z._default(z.enum(rankMethods), "highest"),
  rankkey: z._default(z.enum(rankPeriods), "1day"),
});

export const Route = createFileRoute("/market/rank")({
  validateSearch: RankSearchSchema,
  loaderDeps: ({ search }) => ({ method: search.method, rankkey: search.rankkey }),
  component: MarketRankDashboard,
  loader: async ({ context, deps }) => {
    const token = await context.auth.getToken();
    if (!token) {
      throw redirect({
        to: "/signin",
        search: { redirect: location.href },
        replace: true,
      });
    }
    try {
      const { method, rankkey } = deps;
      const [industryRanks, stockRanks] = await Promise.all([
        context.queryClient.query(industryRankQuery(method, rankkey, token)),
        context.queryClient.query(stockRanksQuery(method, rankkey, token)),
      ]);
      return { industryRanks, stockRanks };
    } catch (error) {
      throw handleLoaderError(context, error);
    }
  },
});

export const marketRankRouteAPI = getRouteApi("/market/rank");

function MarketRankDashboard() {
  return <MarketRank />;
}
