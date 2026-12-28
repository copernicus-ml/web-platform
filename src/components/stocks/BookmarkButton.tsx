import {
  useAddToWatchlistMutation,
  useGetUserWatchlistQuery,
  useRemoveFromWatchlistMutation,
} from "@/queries/user_hooks";
import Bookmark from "../icons/Bookmark";
import { cn } from "@/lib/utils";
import Loader from "../icons/Loader";
import { MAX_WATCHLIST_SIZE } from "@/apis/user";
import { addFlashToast } from "../ui/FlashToast";

type BookmarkButtonProps = {
  symbol: string;
  isUp: boolean;
};

export default function BookmarkButton({ symbol, isUp }: BookmarkButtonProps) {
  const { data: watchlistData, isFetching } = useGetUserWatchlistQuery();
  const { mutate: addMutate, isPending: addPending } = useAddToWatchlistMutation();
  const { mutate: removeMutate, isPending: removePending } =
    useRemoveFromWatchlistMutation();

  const inList = watchlistData?.find((currItem) => currItem.symbol === symbol);
  const pending = isFetching || addPending || removePending;

  const addToWatchlist = (symbol: string) => {
    if (watchlistData && watchlistData.length >= MAX_WATCHLIST_SIZE) {
      addFlashToast({
        title: "watchlist limit exceeded",
        description: `You can save up to ${MAX_WATCHLIST_SIZE} to watchlist`,
        type: "error",
      });
      return;
    }
    addMutate(symbol);
  };

  return (
    <button
      onClick={() => {
        if (pending) return;
        if (inList) removeMutate(symbol);
        else addToWatchlist(symbol);
      }}
      className="opacity-80 hover:opacity-100 transition-opacity duration-100"
      disabled={pending}
    >
      {pending && (
        <Loader
          className={cn(
            "w-4 animate-spin",
            isUp ? "stroke-price-up" : "stroke-price-down",
          )}
        />
      )}
      {!pending && (
        <Bookmark
          className={cn(
            "w-4",
            isUp ? "fill-price-up stroke-price-up" : "fill-price-down stroke-price-down",
            inList ? "stroke-0" : "fill-none",
          )}
        />
      )}
    </button>
  );
}
