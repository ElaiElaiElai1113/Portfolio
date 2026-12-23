import { track } from "@/lib/measurement";
import * as Dialog from "@radix-ui/react-dialog";
import { useLocation } from "react-router-dom";
import { X } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

interface Props {
  type: "archive" | "demo" | "study" | "talk";
  trigger: ReactElement;
  children: ReactNode;
}

export function PortfolioDialog({ type, trigger, children }: Props) {
  // The shared footer and header stay mounted across route changes.
  const { key } = useLocation();
  return (
    <Dialog.Root key={key} onOpenChange={open => { if (open && type === "talk") track("contact"); }}>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="portfolio study-overlay">
          <Dialog.Content
            className="study"
            data-panel={type}
            aria-describedby={undefined}
            onOpenAutoFocus={(event) => {
              if (type === "archive") {
                event.preventDefault();
                document
                  .getElementById("filter")
                  ?.focus({ preventScroll: true });
              }
            }}
          >
            <Dialog.Close className="close" aria-label="Close">
              <X aria-hidden="true" />
            </Dialog.Close>
            {children}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
