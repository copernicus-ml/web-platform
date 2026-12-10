import { useBacktestTradeHistoryQuery } from "@/queries/model_hooks";
import { Table, TBody, THead, TRow } from "@/components/ui/Table";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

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
  const { data } = useBacktestTradeHistoryQuery("main", "30days");
  return (
    <div className="w-full flex-1 h-full overflow-y-auto scrollbar-thin scrollbar-thumb-accent-200 hover:scrollbar-thumb-accent-300">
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
        <TBody className="divide-y divide-frame/70 divide-dashed">
          {data &&
            data.map((record, i) => (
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
    </div>
  );
}
