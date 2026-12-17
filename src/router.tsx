import { QueryClient } from "@tanstack/react-query";
import { createRouter, redirect } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import type { AppRouterContext } from "./routes/__root";
import { addFlashToast } from "./components/ui/FlashToast";

export const queryClient = new QueryClient();
export const router = createRouter({
  routeTree,
  context: { queryClient, auth: undefined! as AppRouterContext["auth"] },
  scrollRestoration: true,
});

export const handleLoaderError = (
  context: AppRouterContext,
  error: string | Error | unknown,
) => {
  if (String(error).includes("401")) {
    context.auth.signOut(() => {
      addFlashToast({
        title: "Authorization Failed",
        description: String(error),
        type: "error",
      });
    });
  } else {
    addFlashToast({
      title: "Failed to get data",
      description: String(error),
      type: "error",
    });
    throw redirect({ to: "/stocks" });
  }
};

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
