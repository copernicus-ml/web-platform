import { Toast } from "@base-ui/react/toast";
import toastStyles from "./FlashToast.module.css";
import { cn } from "@/lib/utils";

const flashToastManager = Toast.createToastManager();
export const addFlashToast = ({
  title,
  description,
  timeout = 3000,
  type = "normal",
}: {
  title: string;
  description: string;
  timeout?: number;
  type?: "error" | "normal";
}) => {
  flashToastManager.add({
    title,
    description,
    timeout,
    type,
  });
};

type ToastProps = {} & React.ComponentProps<"div">;

export default function FlashToast({ children }: ToastProps) {
  return (
    <Toast.Provider toastManager={flashToastManager} limit={1}>
      {children}
      <Toast.Portal>
        <Toast.Viewport className={toastStyles.Viewport}>
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function ToastList() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root
      key={toast.id}
      toast={toast}
      swipeDirection="up"
      className={cn(toastStyles.Toast, "shadow-xl")}
    >
      <Toast.Content className={toastStyles.Content}>
        <div
          className={cn(
            toastStyles.Text,
            toast.type === "error"
              ? `bg-price-down text-background`
              : "bg-background text-primary",
          )}
        >
          <Toast.Title className="text-sm font-bold" />
          <Toast.Description className="text-sm" />
        </div>
      </Toast.Content>
    </Toast.Root>
  ));
}
