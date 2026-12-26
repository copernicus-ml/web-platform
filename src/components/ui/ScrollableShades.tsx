import { cn } from "@/lib/utils";
import { useEffect, useRef, type RefObject } from "react";

type ScrollableShadesProps = {
  targetRef: RefObject<HTMLDivElement | null>;
};

export default function ScrollableShades({ targetRef }: ScrollableShadesProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!targetRef.current || !overlayRef.current) {
      return;
    }
    const element = targetRef.current;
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={overlayRef}
      className={cn(
        "absolute top-0 w-full h-full pointer-events-none opacity-70 rounded-md",
        "data-[pos=top]:bg-[linear-gradient(transparent_0%,transparent_80%,background_100%)]",
        "data-[pos=between]:bg-[linear-gradient(background_0%,transparent_20%,transparent_80%,background_100%)]",
        "data-[pos=bottom]:bg-[linear-gradient(background_0%,transparent_20%,transparent_100%)]",
      )}
    />
  );
}
