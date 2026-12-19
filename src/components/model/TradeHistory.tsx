import { useBacktestTradeHistoryQuery } from "@/queries/model_hooks";
import { Table, TBody, THead, TRow } from "@/components/ui/Table";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { Button, Content, Header, Section, Selections } from "@/components/ui/Section";
import { tradeHistoryWindows, type TradeHistoryWindowOpt } from "@/apis";
import { useLayoutEffect, useRef, useState } from "react";
import { usePagination } from "@/hooks/usePagination";
import Pagination from "@/components/ui/Pagination";
import SearchIcon from "../icons/SearchIcon";
import { useNavigate } from "@tanstack/react-router";

const tableFields = [
  "date",
  "instrument",
  "signalDate",
  "side",
  "price",
  "quantity",
] as const;

export default function TradeHistory() {
  const { t } = useTranslation("model");
  const navigate = useNavigate();
  const [currWindow, setCurrWindow] = useState<TradeHistoryWindowOpt>("30days");
  const [searchText, setSearchText] = useState<string>("");
  const timeoutRef = useRef<number>(null);
  const lazyUpdateSearchText = (text: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setSearchText(text);
    }, 500);
  };

  const { data, isLoading } = useBacktestTradeHistoryQuery("main", currWindow);
  const filteredData =
    searchText === "" || !data
      ? data
      : data.filter((record) => record.instrument.startsWith(searchText.toUpperCase()));

  const { page, numPages, toNext, toPrev, toPage } = usePagination(
    filteredData ? filteredData.length : 1,
    48,
  );
  const segment = filteredData && filteredData.slice(page.startIdx, page.endIdx);
  useLayoutEffect(() => {
    toPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currWindow, searchText]);

  return (
    <Section className="flex-1 flex flex-col h-full overflow-hidden">
      <Header className="justify-end min-h-7 flex-wrap-reverse md:justify-between">
        <div className="flex pl-3 items-center gap-2 border-t md:border-r md:border-t-0 border-frame border-dashed h-7 w-full md:w-fit">
          <SearchIcon className="stroke-accent-400 w-4 h-4" />
          <input
            onChange={(e) => lazyUpdateSearchText(e.target.value)}
            placeholder={t("table.searchPlaceholder")}
            // put 16px (the minimum font size) to avoid ios safari auto zoom
            className="text-[16px] placeholder:text-sm md:text-sm focus-visible:outline-none"
          />
        </div>
        <Selections className="border-l border-frame border-dashed">
          {tradeHistoryWindows.map((window) => (
            <Button
              key={`trade-record-${window}`}
              active={currWindow === window}
              onClick={() => setCurrWindow(window)}
              className="min-w-18 h-7"
            >
              {t(`table.${window}`)}
            </Button>
          ))}
        </Selections>
      </Header>
      <Content className="flex-1 h-full overflow-y-auto overflow-x-auto">
        <Table className="w-full min-w-110">
          <THead className="h-fit">
            <TRow className="flex items-center text-center py-1.5">
              {tableFields.map((field) => (
                <td key={`trade-history-${field}`} className="flex-1 text-xs">
                  {t(`table.${field}`)}
                </td>
              ))}
            </TRow>
          </THead>
          <TBody className={cn("divide-y divide-frame/70", isLoading && "opacity-60")}>
            {segment &&
              segment.map((record, i) => (
                <TRow
                  key={`trade-history-row-${i}`}
                  className="flex items-center text-center"
                >
                  {tableFields.map((field) => (
                    <td
                      key={`trade-history-row-${i}-${field}`}
                      className={cn(
                        "flex-1 text-sm py-1",
                        field === "instrument" && "hover:cursor-pointer hover:underline",
                        (field === "instrument" || field === "side") && "font-semibold",
                        field === "side" &&
                          (record[field] === "sell" ? "text-blue" : "text-price-down"),
                      )}
                      onClick={() =>
                        field === "instrument" &&
                        navigate({ to: `/stocks/${record.instrument}` })
                      }
                    >
                      {field === "price" ? record[field].toFixed(2) : record[field]}
                    </td>
                  ))}
                </TRow>
              ))}
          </TBody>
        </Table>
      </Content>
      <Pagination
        numPages={numPages}
        currPage={page.currPage}
        toNextPage={toNext}
        toPrevPage={toPrev}
        toPage={toPage}
      />
    </Section>
  );
}
