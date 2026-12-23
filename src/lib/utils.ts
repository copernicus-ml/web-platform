import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const parseDate = (date: string): Array<string> => {
  const [year, month, day] = date.split("-");
  return [year, month, day];
};

const parseVolume = (volume: number): string => {
  if (volume >= 1_000_000) {
    return `${(volume / 1_000_000).toFixed(2)}M`;
  } else {
    return `${(volume / 1_000).toFixed(2)}K`;
  }
};

const computePriceChange = (
  startPrice: number | undefined,
  endPrice: number | undefined,
) => {
  if (startPrice === undefined || endPrice === undefined) {
    return "0%";
  }
  const pctChange = ((endPrice - startPrice) / Math.max(startPrice, 0.01)) * 100;
  return `${pctChange.toFixed(2)}%`;
};

const getMonthName = (monthStr: string): string => {
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthIdx = Number(monthStr) - 1;
  return monthNames[monthIdx];
};

const digitToPercent = (value: number, digits?: number, sign: boolean = false) => {
  let signStr = "";
  let fixedDigits = 2;
  if (digits !== undefined) {
    fixedDigits = Math.min(2, Math.max(Math.round(digits), 0));
  }
  if (sign && value > 0) signStr = "+";
  return `${signStr}${(value * 100).toFixed(fixedDigits)}%`;
};

export { cn, parseDate, getMonthName, parseVolume, computePriceChange, digitToPercent };
