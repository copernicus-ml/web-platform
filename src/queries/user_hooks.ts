import {
  addToWatchlist,
  getWatchlist,
  removeFromWatchlist,
  type GetWatchlistResponse,
  type WatchlistItem,
} from "@/apis/user";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouteContext } from "@tanstack/react-router";
// this should be the same query client in the router setup
import { queryClient } from "@/router";
import { addFlashToast } from "@/components/ui/FlashToast";

const getUserWatchlistQueryKeys = ["user", "watchlist"];

export const useGetUserWatchlistQuery = () => {
  const getToken = useRouteContext({
    from: "__root__",
    select: (context) => context.auth.getToken,
  });
  return useQuery({
    queryKey: getUserWatchlistQueryKeys,
    queryFn: async ({ signal }) => {
      const authToken = await getToken();
      if (!authToken) throw "missing auth token";
      return getWatchlist(authToken, signal);
    },
    // we only fetch the list once.
    // all of the following add/delete will be handled
    // locally through jotai state management
    staleTime: Infinity,
  });
};

export const useAddToWatchlistMutation = () => {
  const getToken = useRouteContext({
    from: "__root__",
    select: (context) => context.auth.getToken,
  });
  return useMutation({
    mutationFn: async (symbol: string) => {
      const authToken = await getToken();
      if (!authToken) throw "missing auth token";
      // may need to add query invalidation in onSuccess function
      return addToWatchlist(symbol, authToken);
    },
    onSuccess: (watchlistItem: WatchlistItem | null) => {
      if (watchlistItem === null) return;
      queryClient.setQueryData(
        getUserWatchlistQueryKeys,
        (prevList: GetWatchlistResponse | undefined) => {
          if (prevList === undefined) return undefined;
          const filteredList = prevList.filter(
            (item) => item.symbol !== watchlistItem.symbol,
          );
          return [...filteredList, watchlistItem];
        },
      );
    },
    onError: (error) => {
      addFlashToast({
        title: "adding to watchlist failed",
        description: String(error),
        type: "error",
      });
    },
  });
};

export const useRemoveFromWatchlistMutation = () => {
  const getToken = useRouteContext({
    from: "__root__",
    select: (context) => context.auth.getToken,
  });
  return useMutation({
    mutationFn: async (symbol: string) => {
      const authToken = await getToken();
      if (!authToken) throw "missing auth token";
      return removeFromWatchlist(symbol, authToken);
    },
    onSuccess: (removedSymbol: string) => {
      queryClient.setQueryData(
        getUserWatchlistQueryKeys,
        (prevList: GetWatchlistResponse | undefined) => {
          if (prevList === undefined) return;
          return prevList.filter((item) => item.symbol !== removedSymbol);
        },
      );
    },
    onError: (error) => {
      addFlashToast({
        title: "removing from watchlist failed",
        description: String(error),
        type: "error",
      });
    },
  });
};
