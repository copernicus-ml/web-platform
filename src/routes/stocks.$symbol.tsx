import { dataWindows, FeatureGroups } from "@/apis";
import StockInfo from "@/components/stocks/StockInfo";
import {
  stockFeatureQuery,
  stockInfoQuery,
  stockListQuery,
  stockPriceQuery,
} from "@/queries/stock";
import { createFileRoute, getRouteApi, redirect } from "@tanstack/react-router";
import { z } from "@/lib/zod";
import PriceSection from "@/components/stocks/PriceSection";
import FeaturesSection from "@/components/stocks/FeaturesSection";
import FeatureGroupSidebar from "@/components/stocks/FeatureGroupSidebar";
import { addSearchHistory } from "@/lib/storage";
import StockPicker from "@stocks/StockPicker";
import { handleLoaderError } from "@/router";

const searchSchema = z.object({
  window: z.catch(z.enum(dataWindows), "60D"),
  group: z.catch(z.enum(FeatureGroups), "pricemomentum"),
});

export type StockSearchSchema = z.infer<typeof searchSchema>;

export const Route = createFileRoute("/stocks/$symbol")({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({
    window: search.window,
    group: search.group,
  }),
  loader: async ({ context, params, deps, location }) => {
    const token = await context.auth.getToken();
    if (!token) {
      throw redirect({
        to: "/signin",
        search: { redirect: location.href },
        replace: true,
      });
    }
    try {
      const [info, list, prices, features] = await Promise.all([
        context.queryClient.query(stockInfoQuery(params.symbol, token)),
        context.queryClient.query(stockListQuery(token)),
        context.queryClient.query(stockPriceQuery(params.symbol, deps.window, token)),
        context.queryClient.query(
          stockFeatureQuery(params.symbol, deps.window, deps.group, token),
        ),
      ]);
      addSearchHistory(params.symbol, deps.window, deps.group);
      return { info, list, prices, features };
    } catch (error) {
      throw handleLoaderError(context, error);
    }
  },
  component: StocksDashboard,
});

export const stockRouteAPI = getRouteApi("/stocks/$symbol");

function StocksDashboard() {
  return (
    <div className="relative w-full h-full flex divide-x overflow-x-hidden">
      <StockPicker />
      <div className="w-full h-full flex flex-col justify-center divide-y">
        <StockInfo />
        <div className="relative flex-1 flex md:divide-x">
          <div className="w-full flex-1 flex flex-col divide-y pb-2">
            <PriceSection className="flex flex-col flex-3" />
            <FeaturesSection className="flex flex-col flex-2" />
          </div>
          <FeatureGroupSidebar />
        </div>
      </div>
    </div>
  );
}
