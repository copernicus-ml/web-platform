import { SignOutButton } from "@clerk/react";
import ExitIcon from "./icons/ExitIcon";
import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import LanguageSelector from "@/components/LanguageSelector";
import Languages from "@/components/icons/Languages";
import clsx from "clsx";
import Panel from "./icons/Panel";
import { toggleFeatureSidebar } from "@stocks/FeatureGroupSidebar";
import { toggleStockPicker } from "@stocks/StockPicker";
import { toggleModelOutput } from "@/components/model/ModelOutput";

const routes = [
  { path: "model", label: "Model", target: "/model" },
  { path: "stocks", label: "Stocks", target: "/stocks" },
  { path: "market", label: "Market", target: "/market" },
];

const getLeftPanelOptions = (path: string) => {
  const show = path.startsWith("/stock") || path.startsWith("/model");
  let toggleFunc = undefined;
  if (path.startsWith("/stock")) toggleFunc = toggleStockPicker;
  if (path.startsWith("/model")) toggleFunc = toggleModelOutput;
  return { show, toggleFunc };
};

const getRightPanelOptions = (path: string) => {
  const show = path.startsWith("/stock");
  const toggleFunc = toggleFeatureSidebar;
  return { show, toggleFunc };
};

const styles = {
  headerIcon: clsx(
    "my-auto w-6.5 h-6.5 p-1 stroke-accent-500 hover:stroke-primary hover:cursor-pointer hover:bg-background rounded-sm transition-colors duration-100",
  ),
};

export default function Header() {
  const location = useLocation();
  const path = location.pathname;
  const { show: showLeftPanelControl, toggleFunc: leftControlFn } =
    getLeftPanelOptions(path);
  const { show: showRightPanelControl, toggleFunc: rightControlFn } =
    getRightPanelOptions(path);
  return (
    <div className="w-full flex items-center justify-center md:h-11 h-10 border-b border-frame border-dashed gap-3 px-4">
      {showLeftPanelControl && (
        <button
          className={cn("block", path.startsWith("/model") ? "md:hidden" : "lg:hidden")}
          onClick={leftControlFn}
        >
          <Panel className={cn(styles.headerIcon, "rotate-180")} />
        </button>
      )}
      <div className="max-w-(--max-width) flex justify-between items-center w-full h-full sm:gap-10 md:px-4 ">
        <div className="h-full flex items-center gap-2">
          <img src="/favicon.svg" className="py-1 w-7 min-w-7" />
          <h2 className="font-bold text-lg hidden sm:block">Copernicus</h2>
        </div>
        <div className="flex-1 flex h-full items-center justify-center sm:justify-start gap-1 text-accent-500 text-sm">
          {routes.map((route) => (
            <Link
              key={`header-${route.label}`}
              to={route.target}
              className={cn(
                "px-2 md:px-3 py-0.5 rounded-sm hover:bg-background hover:cursor-pointer hover:text-primary",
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
      {showRightPanelControl && (
        <button className={"md:hidden block"} onClick={rightControlFn}>
          <Panel className={styles.headerIcon} />
        </button>
      )}
    </div>
  );
}
