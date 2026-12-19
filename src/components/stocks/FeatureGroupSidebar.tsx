import { FeatureGroups, type FeatureGroupOpt } from "@/apis";
import FeatureGroupCard from "@/components/ui/FeatureGroupCard";
import { cn } from "@/lib/utils";
import { stockRouteAPI } from "@/routes/stocks.$symbol";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export const FEATURE_SIDEBAR_ID = "stocks-feature-sidebar";

export const toggleFeatureSidebar = () => {
  const sidebar = document.getElementById(FEATURE_SIDEBAR_ID);
  if (!sidebar) return;
  sidebar.dataset.visible = sidebar.dataset.visible === "true" ? "false" : "true";
};

const hideFeatureSidebar = () => {
  const sidebar = document.getElementById(FEATURE_SIDEBAR_ID);
  if (!sidebar) return;
  sidebar.dataset.visible = "false";
};

export default function FeatureGroupSidebar() {
  const { t } = useTranslation("stocks");
  const sidebarRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const featureGroup = stockRouteAPI.useSearch({
    select: (search) => search.group,
  });
  const navigate = stockRouteAPI.useNavigate();

  const changeFeatureGroup = (nextFeatureGroup: FeatureGroupOpt) => {
    navigate({
      to: ".",
      search: (previous) => ({ ...previous, group: nextFeatureGroup }),
    });
  };

  useEffect(() => {
    if (!sidebarRef.current || !overlayRef.current) {
      return;
    }
    const element = sidebarRef.current;
    const overlay = overlayRef.current;
    const checkScroll = () => {
      const scrollHeight = element.scrollHeight;
      const scrollTop = element.scrollTop;
      const clientHeight = element.clientHeight;
      const isTop = scrollTop === 0;
      const isBottom = clientHeight + scrollTop >= scrollHeight * 0.95;
      if (isTop && isBottom) overlay.setAttribute("data-pos", "none");
      else if (isTop) overlay.setAttribute("data-pos", "top");
      else if (isBottom) overlay.setAttribute("data-pos", "bottom");
      else if (!isTop && !isBottom) overlay.setAttribute("data-pos", "between");
    };
    checkScroll();
    element.addEventListener("scroll", checkScroll);
    element.addEventListener("resize", checkScroll);
    return () => {
      element.removeEventListener("scroll", checkScroll);
      element.removeEventListener("resize", checkScroll);
    };
  }, []);

  return (
    <>
      <div
        className={cn(
          "absolute peer top-0 right-0 w-full h-full border-l border-dashed border-frame flex flex-col max-w-60 bg-background z-10",
          "transition-transform duration-100 translate-x-full",
          "data-[visible=true]:translate-x-0 data-[visible=true]:shadow-2xl",
          "md:static md:translate-x-0 md:border-none md:shadow-none md:data-[visible=true]:shadow-none",
        )}
        id={FEATURE_SIDEBAR_ID}
      >
        <div className="h-8 flex justify-center items-center border-b border-frame bg-accent-100 border-dashed">
          <h2 className="text-sm">{t("ui.basicfeatures")}</h2>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div
            ref={sidebarRef}
            className="h-full overflow-y-auto scrollbar-none divide-y"
          >
            {FeatureGroups.map((group) => (
              <FeatureGroupCard
                key={`sidebar-${group}`}
                featureGroup={group}
                active={featureGroup === group}
                onClick={() => changeFeatureGroup(group)}
              />
            ))}
          </div>
          <div
            ref={overlayRef}
            className={cn(
              "absolute top-0 w-full h-full pointer-events-none opacity-70 rounded-md",
              "data-[pos=top]:bg-[linear-gradient(transparent_0%,transparent_80%,background_100%)]",
              "data-[pos=between]:bg-[linear-gradient(background_0%,transparent_20%,transparent_80%,background_100%)]",
              "data-[pos=bottom]:bg-[linear-gradient(background_0%,transparent_20%,transparent_100%)]",
            )}
          />
        </div>
      </div>
      {/* backdrop blur for sidebar on small screen */}
      <div
        className="absolute z-0 left-0 top-0 w-full h-full hidden peer-data-[visible=true]:block md:peer-data-[visible=true]:hidden backdrop-blur-[2px]"
        onClick={hideFeatureSidebar}
      />
    </>
  );
}
