import { forgetWork, useWorkReturn } from "@/lib/workReturn";
import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export function ScrollToTop() {
  const { key, hash, state } = useLocation();
  const origin = useWorkReturn();
  const action = useNavigationType();
  const previousKey = useRef(key);

  // Back and Forward can revisit a card repeatedly. Taking a new path from
  // that history entry replaces the old destination and its saved position.
  useLayoutEffect(() => {
    const from = previousKey.current;
    if (key !== from && action !== "POP" && state?.workOrigin !== from)
      forgetWork(from);
    previousKey.current = key;
  }, [key, action, state]);

  // The router owns section offsets. Native restoration can otherwise overwrite
  // the anchored position with the scroll offset of a previously clicked link.
  useLayoutEffect(() => {
    if (!("scrollRestoration" in window.history)) return;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  useEffect(() => {
    if (hash || origin) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [key, hash, origin]);

  return null;
}
