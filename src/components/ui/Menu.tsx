import { cn } from "@/lib/utils";
import { Menu } from "@base-ui/react/menu";

export const MenuRoot = ({ children, ...props }: React.ComponentProps<"div">) => {
  return <Menu.Root {...props}>{children}</Menu.Root>;
};

export const MenuTrigger = ({ children }: React.PropsWithChildren) => {
  return <Menu.Trigger>{children}</Menu.Trigger>;
};

type MenuBodyProps = {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
} & React.ComponentProps<"div">;

export const MenuBody = ({
  side = "bottom",
  align = "end",
  className,
  children,
}: MenuBodyProps) => {
  return (
    <Menu.Portal>
      <Menu.Positioner
        side={side}
        align={align}
        alignOffset={-10}
        className="outline-0 z-10"
      >
        <Menu.Popup
          className={cn(
            "origin-(--transform-origin) relative border border-frame/50 border-solid bg-background transition-[transform,opacity] duration-100",
            "data-starting-style:opacity-0 data-starting-style:scale-90",
            "data-ending-style:opacity-0 data-ending-style:scale-90",
            "shadow-xl",
            className,
          )}
        >
          {children}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  );
};

type MenuItemProps = {
  closeOnClick?: boolean;
} & React.ComponentProps<"div">;

export const MenuItem = ({ children, ...props }: MenuItemProps) => {
  return <Menu.Item {...props}>{children}</Menu.Item>;
};
