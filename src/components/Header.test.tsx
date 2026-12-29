import { render, screen } from "@testing-library/react";
import { vi, describe, beforeEach, it, expect } from "vitest";
import Header from "./Header";

const mocks = vi.hoisted(() => ({
  useLocation: vi.fn(),
}));

vi.mock("@tanstack/react-router", () => ({
  useLocation: mocks.useLocation,
  Link: ({ to, children, ...props }: { to: string } & React.ComponentProps<"div">) => {
    return (
      <div {...props}>
        <p>{to}</p>
        {children}
      </div>
    );
  },
}));

vi.mock("@stocks/FeatureGroupSidebar", () => ({
  toggleFeatureSidebar: () => {},
}));

vi.mock("@stocks/StockPicker", () => ({
  toggleStockPicker: () => {},
}));

vi.mock("@/components/model/ModelOutput", () => ({
  toggleModelOutput: () => {},
}));

vi.mock("@/components/Settings", () => ({
  default: ({ children }: React.ComponentProps<"div">) => <div>{children}</div>,
}));

describe("Header", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("renders header", () => {
    mocks.useLocation.mockReturnValue({ pathname: "/stocks" });
    render(<Header />);
    expect(screen.getByText("Stocks")).toBeInTheDocument();
    expect(screen.getByText("Market")).toBeInTheDocument();
  });
});
