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
import { useTranslation } from "react-i18next";

type BookmarkButtonProps = {
  symbol: string;
  isUp: boolean;
};

export default function BookmarkButton({ symbol, isUp }: BookmarkButtonProps) {
  const { t } = useTranslation("stocks");
  const { data: watchlistData, isFetching } = useGetUserWatchlistQuery();
  const { mutate: addMutate, isPending: addPending } = useAddToWatchlistMutation();
  const { mutate: removeMutate, isPending: removePending } =
    useRemoveFromWatchlistMutation();

  const inList = watchlistData?.find((currItem) => currItem.symbol === symbol);
  const pending = isFetching || addPending || removePending;

  const addToWatchlist = (symbol: string) => {
    if (watchlistData && watchlistData.length >= MAX_WATCHLIST_SIZE) {
      addFlashToast({
        title: t("ui.watchlistLimitTitle"),
        description: t("ui.watchlistLimitDesc", { limit: MAX_WATCHLIST_SIZE }),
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
