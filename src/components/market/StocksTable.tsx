import type { StockRankRecord } from "@/apis";
import { Table, TBody, THead, TRow } from "../ui/Table";
import { cn, digitToPercent } from "@/lib/utils";
import { useTranslation } from "react-i18next";
import { useNavigate } from "@tanstack/react-router";

const tableFields = [
  "companyName",
  "pct1d",
  "pct5d",
  "pct10d",
  "pct20d",
  "sector",
  "subIndustry",
] as const;

type StocksTableProps = {
  stocks: StockRankRecord[];
};

export default function StocksTable({ stocks }: StocksTableProps) {
  const { t } = useTranslation(["market", "industries"]);
  const navigate = useNavigate();

  if (!stocks || stocks.length === 0) return <></>;
  return (
    <div className="h-full overflow-y-auto">
      <Table className="w-full h-full">
        <THead className="h-fit">
          <TRow className="flex items-center text-center py-1.5">
            {tableFields.map((field) => (
              <td
                key={`stocks-rank-${field}`}
                className={cn(
                  "flex-1 text-xs",
                  field === "subIndustry" && "min-w-68",
                  (field === "companyName" || field === "sector") && "min-w-46",
                )}
              >
                {t(`table.${field}`)}
              </td>
            ))}
          </TRow>
        </THead>
        <TBody className={cn("divide-y divide-frame/70")}>
          {stocks.map((record, i) => (
            <TRow
              key={`trade-history-row-${i}`}
              className="flex items-center text-center hover:bg-accent-100"
            >
              {tableFields.map((field) => (
                <td
                  key={`trade-history-row-${i}-${field}`}
                  className={cn(
                    "flex-1 text-sm py-1.5 px-4",
                    field === "subIndustry" && "min-w-68 text-start",
                    (field === "subIndustry" || field === "sector") && "truncate",
                    (field === "companyName" || field === "sector") &&
                      "min-w-46 text-start",
                    typeof record[field] === "number" &&
                      (record[field] >= 0
                        ? "text-price-up font-semibold"
                        : "text-price-down font-semibold"),
                    field === "companyName" &&
                      "cursor-pointer hover:underline hover:font-semibold",
                  )}
                  onClick={() => {
                    if (field !== "companyName") return;
                    navigate({
                      to: "/stocks/$symbol",
                      params: { symbol: record.symbol },
                      search: { window: "60D", group: "pricemomentum" },
                    });
                  }}
                >
                  {typeof record[field] === "number"
                    ? digitToPercent(record[field], 2, true)
                    : field === "sector" || field === "subIndustry"
                      ? t(`${field}.${record[field]}`, {
                          ns: "industries",
                          defaultValue: record[field],
                        })
                      : record[field]}
                </td>
              ))}
            </TRow>
          ))}
        </TBody>
      </Table>
    </div>
  );
}
