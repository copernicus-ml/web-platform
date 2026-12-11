import { useBacktestTradeHistoryQuery } from "@/queries/model_hooks";
import { Table, TBody, THead, TRow } from "@/components/ui/Table";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { Button, Content, Header, Section, Selections } from "@/components/ui/Section";
import { tradeHistoryWindows, type TradeHistoryWindowOpt } from "@/apis";
import { useLayoutEffect, useState } from "react";
import { usePagination } from "@/hooks/usePagination";
import Pagination from "@/components/ui/Pagination";

const tableFields = [
  "date",
  "instrument",
  "signal_date",
  "side",
  "price",
  "quantity",
] as const;

export default function TradeHistory() {
  const { t } = useTranslation("model");
  const [currWindow, setCurrWindow] = useState<TradeHistoryWindowOpt>("30days");
  const { data, isLoading } = useBacktestTradeHistoryQuery("main", currWindow);
  const { page, numPages, toNext, toPrev, toPage } = usePagination(
    data ? data.length : 1,
    48,
  );
  const filteredData = data && data.slice(page.startIdx, page.endIdx + 1);
  useLayoutEffect(() => {
    toPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currWindow]);

  return (
    <Section className="flex-1 flex flex-col h-full overflow-hidden">
      <Header>
        <Selections className="border-l border-frame border-dashed">
          {tradeHistoryWindows.map((window) => (
            <Button
              key={`trade-record-${window}`}
              active={currWindow === window}
              onClick={() => setCurrWindow(window)}
              className="min-w-20"
            >
              {t(`table.${window}`)}
            </Button>
          ))}
        </Selections>
      </Header>
      <Content className="w-full flex-1 h-full overflow-y-auto scrollbar-thin scrollbar-thumb-accent-200 hover:scrollbar-thumb-accent-300">
        <Table className="w-full">
          <THead className="h-fit">
            <TRow className="w-full flex items-center text-center py-1.5">
              {tableFields.map((field) => (
                <td key={`trade-history-${field}`} className="flex-1 text-xs">
                  {t(`table.${field}`)}
                </td>
              ))}
            </TRow>
          </THead>
          <TBody
            className={cn(
              "divide-y divide-frame/70 divide-dashed",
              isLoading && "opacity-60",
            )}
          >
            {filteredData &&
              filteredData.map((record, i) => (
                <TRow
                  key={`trade-history-row-${i}`}
                  className="w-full flex items-center text-center"
                >
                  {tableFields.map((field) => (
                    <td
                      key={`trade-history-row-${i}-${field}`}
                      className={cn(
                        "flex-1 text-sm py-1",
                        (field === "instrument" || field === "side") && "font-semibold",
                        field === "side" &&
                          (record[field] === "sell" ? "text-blue" : "text-price-down"),
                      )}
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
