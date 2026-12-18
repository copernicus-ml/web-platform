import { SignOutButton } from "@clerk/react";
import ExitIcon from "./icons/ExitIcon";
import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import LanguageSelector from "@/components/LanguageSelector";
import Languages from "@/components/icons/Languages";
import clsx from "clsx";

const routes = [
  { path: "model", label: "Model", target: "/model" },
  { path: "stocks", label: "Stocks", target: "/stocks" },
  { path: "market", label: "Market", target: "/market" },
];

const styles = {
  headerIcon: clsx(
    "my-auto w-6.5 h-6.5 p-1 stroke-accent-500 hover:stroke-primary hover:cursor-pointer hover:bg-background rounded-sm transition-colors duration-100",
  ),
};

export default function Header() {
  const location = useLocation();
  const path = location.pathname;
  return (
    <div className="w-full flex items-center justify-center md:h-11 h-10 border-b border-frame border-dashed">
      <div className="max-w-(--max-width) flex justify-between w-full h-full px-4 gap-10">
        <div className="h-full flex items-center gap-2">
          <img src="/favicon.svg" className="py-1 w-7 min-w-7" />
          <h2 className="font-bold text-lg hidden sm:block">Copernicus</h2>
        </div>
        <div className="flex-1 flex h-full items-center gap-1 text-accent-500 text-sm">
          {routes.map((route) => (
            <Link
              key={`header-${route.label}`}
              to={route.target}
              className={cn(
                "px-2 md:px-3 py-2 rounded-sm hover:bg-background hover:cursor-pointer hover:text-primary",
                "transition-colors duration-100",
                path.startsWith(route.target) && "font-bold text-primary",
              )}
            >
              {route.label}
            </Link>
          ))}
        </div>
        <div className="h-full flex items-center justify-end gap-3">
          <LanguageSelector>
            <Languages strokeWidth={1.5} className={styles.headerIcon} />
          </LanguageSelector>
          <SignOutButton>
            <ExitIcon className={styles.headerIcon} strokeWidth={1.8} />
          </SignOutButton>
        </div>
      </div>
    </div>
  );
}
