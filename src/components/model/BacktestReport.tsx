import { usePlotSize } from "@/hooks/usePlotSize";
// import { modelRouteAPI } from "@/routes/model";
import NavTrend from "./plot/NavTrend";

export default function BacktestReport() {
  // const { report } = modelRouteAPI.useLoaderData();
  const { plotSize, plotContainerRef } = usePlotSize();
  return (
    <div className="w-full flex-1">
      <div className="w-full h-full" ref={plotContainerRef}>
        <NavTrend width={plotSize.width} height={plotSize.height} />
      </div>
    </div>
  );
}
