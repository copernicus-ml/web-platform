import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/market")({
  beforeLoad: ({ location }) => {
    if (location.pathname.replaceAll("/", "") === "market") {
      throw redirect({
        to: "/market/rank",
        search: { method: "highest", rankkey: "1day" },
      });
    }
  },
  component: MarketLayout,
});

function MarketLayout() {
  return <Outlet />;
}
