import { useSyncExternalStore } from "react";

function subscribe(update: () => void) {
  const query = window.matchMedia("(max-width: 850px)");
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

// On narrow screens the live example follows the introduction.
export function useWorkAnchor() {
  const stacked = useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(max-width: 850px)").matches,
  );
  return stacked ? "/#work" : "/#selected-work";
}
