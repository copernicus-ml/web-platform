import type { SubplotProps } from "@/components/stocks/shared";
import DEMASpread from "./DEMASpread";

type DEMAFeaturePlotProps = {} & SubplotProps<"dema">;

export default function DEMAFeaturePlot({ features, width, x, y }: DEMAFeaturePlotProps) {
  const props = { features, width, x, y };
  return <DEMASpread {...props} />;
}
