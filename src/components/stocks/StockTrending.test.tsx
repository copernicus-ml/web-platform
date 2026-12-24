import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import StockTrending, { type StockTrendingProps } from "./StockTrending";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const mocks = vi.hoisted(() => ({
  getToken: vi.fn(),
  useRouteContext: vi.fn(),
  getTrendingStocks: vi.fn(),
  addFlashToast: vi.fn(),
}));

vi.mock("@tanstack/react-router", () => ({
  useRouteContext: mocks.useRouteContext,
}));

vi.mock("@/components/ui/FlashToast", () => ({
  addFlashToast: mocks.addFlashToast,
}));

vi.mock("@/apis", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/apis")>()),
  getTrendingStocks: mocks.getTrendingStocks,
}));

const StockTrendingWithQueryClient = (props: StockTrendingProps) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return (
    <QueryClientProvider client={client}>
      <StockTrending {...props} />
    </QueryClientProvider>
  );
};

describe("StockTrending", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getToken.mockResolvedValue("test-token");
    mocks.useRouteContext.mockImplementation(({ select }) =>
      select({ auth: { getToken: mocks.getToken } }),
    );
  });

  it("shows the top 10 daily movers and selects a stock on mouse down", async () => {
    mocks.getTrendingStocks.mockResolvedValue(
      Array.from({ length: 10 }, (_, index) => ({
        symbol: "S" + (index + 1),
        companyName: "Stock " + (index + 1),
        pctChange: (index + 1) / 100,
      })),
    );
    const selectStock = vi.fn();
    render(<StockTrendingWithQueryClient currSymbol="S11" selectStock={selectStock} />);
    const buttons = await screen.findAllByRole("button");
    expect(buttons).toHaveLength(10);
    expect(buttons[0]).toHaveAccessibleName("S1 Stock 1 +1.00%");
    expect(buttons[9]).toHaveAccessibleName("S10 Stock 10 +10.00%");
    fireEvent.mouseDown(buttons[0]);
    expect(selectStock).toHaveBeenCalledWith("S1");
  });

  it("skips the query when no auth token is available", async () => {
    mocks.getToken.mockResolvedValue(null);
    await act(async () => {
      render(<StockTrendingWithQueryClient currSymbol="S11" selectStock={vi.fn()} />);
    });
    expect(mocks.getToken).toHaveBeenCalledOnce();
    expect(mocks.getTrendingStocks).not.toHaveBeenCalled();
  });

  it("shows an error toast when the query rejects", async () => {
    mocks.getTrendingStocks.mockRejectedValue(new Error("Request failed"));
    render(<StockTrendingWithQueryClient currSymbol="S11" selectStock={vi.fn()} />);
    await waitFor(() => {
      expect(mocks.addFlashToast).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Failed to get stock day runners",
          description: "Error: Request failed",
          type: "error",
        }),
      );
    });
  });
});
