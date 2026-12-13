import { cn } from "@/lib/utils";
import Chevron from "../icons/Chevron";

type PaginationProps = {
  numPages: number;
  currPage: number;
  availableOffset?: number;
  toNextPage: () => void;
  toPrevPage: () => void;
  toPage: (page: number) => void;
};
export default function Pagination({
  numPages,
  currPage,
  availableOffset = 2,
  toNextPage,
  toPrevPage,
  toPage,
}: PaginationProps) {
  const chunkStart = Math.max(1, currPage - availableOffset);
  const chunkEnd = Math.min(numPages, currPage + availableOffset);

  const getButtonStyle = (page?: number) =>
    cn(
      "w-6 h-6 leading-6",
      page !== undefined && currPage !== page && "hover:bg-accent-100",
      currPage === page ? "font-semibold text-primary" : "font-normal text-accent-400",
    );

  return (
    <div className="flex w-full items-center justify-center gap-3 h-9 transition-colors duration-100">
      <button onClick={toPrevPage} className={cn(currPage === 1 && "cursor-default")}>
        <Chevron
          className={cn(
            "-rotate-90 w-5 h-5",
            currPage !== 1 && "hover:bg-accent-100",
            currPage === 1 && "text-accent-300",
          )}
        />
      </button>
      <div className="flex min-w-60 items-center justify-center gap-0.5 h-8">
        {chunkStart > 1 && (
          <button onClick={() => toPage(1)} className={getButtonStyle(1)}>
            1
          </button>
        )}
        {chunkStart > 2 && <button className={getButtonStyle()}>...</button>}
        {Array.from({ length: chunkEnd - chunkStart + 1 }, (_, i) => chunkStart + i).map(
          (page) => (
            <button
              key={`pagination-${page}`}
              onClick={() => toPage(page)}
              className={getButtonStyle(page)}
            >
              {page}
            </button>
          ),
        )}
        {chunkEnd < numPages - 1 && <button className={getButtonStyle()}>...</button>}
        {chunkEnd < numPages && (
          <button onClick={() => toPage(numPages)} className={getButtonStyle(numPages)}>
            {numPages}
          </button>
        )}
      </div>
      <button
        onClick={toNextPage}
        className={cn(currPage === numPages && "cursor-default")}
      >
        <Chevron
          className={cn(
            "rotate-90 w-5 h-5",
            currPage !== numPages && "hover:bg-accent-100",
            currPage === numPages && "text-accent-300",
          )}
        />
      </button>
    </div>
  );
}
