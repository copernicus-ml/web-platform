import type { SubplotProps } from "@/components/stocks/shared";
import OBVPressure from "./OBVPressure";
import OBVMomentum from "./OBVMomentum";

type OBVFeaturePlotProps = { subplotName: string } & SubplotProps<"obv">;

export default function OBVFeaturePlot({
  subplotName,
  features,
  width,
  x,
  y,
}: OBVFeaturePlotProps) {
  const props: SubplotProps<"obv"> = { features, width, x, y };
  switch (subplotName) {
    case "pressure":
      return <OBVPressure {...props} />;
    case "momentum":
      return <OBVMomentum {...props} />;
    default:
      return <></>;
  }
}
