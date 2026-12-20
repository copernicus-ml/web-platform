import type { SubplotProps } from "@/components/stocks/shared";
import Acceleration from "./Acceleration";

type MACDFeatureProps = {} & SubplotProps<"macd">;

export default function MACDFeaturePlot({ features, x, y, width }: MACDFeatureProps) {
  const props = { features, x, y, width };
  return <Acceleration {...props} />;
}
