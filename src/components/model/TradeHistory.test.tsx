import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import i18n from "@/i18n/i18n";
import TradeHistory from "./TradeHistory";

const mocks = vi.hoisted(() => ({
  navigate: vi.fn(),
}));

vi.mock("@tanstack/react-router", () => ({
  useNavigate: () => mocks.navigate,
}));

vi.mock("@/queries/model_hooks", () => ({
  useBacktestTradeHistoryQuery: () => ({
    data: [
      {
        date: "2026-12-10",
        signalDate: "2026-12-09",
        instrument: "AAPL",
        side: "buy",
        price: 150,
        quantity: 1,
        notional: 150,
        cost: 0,
      },
    ],
    isLoading: false,
  }),
}));

describe("TradeHistory", () => {
  it("navigates to a stock when its symbol is clicked", async () => {
    await i18n.loadNamespaces("model");
    const user = userEvent.setup();
    render(<TradeHistory />);
    await user.click(screen.getByRole("cell", { name: "AAPL" }));
    expect(mocks.navigate).toHaveBeenCalledWith({ to: "/stocks/AAPL" });
  });
});
