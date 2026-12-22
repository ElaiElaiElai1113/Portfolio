import { useLocation, useNavigationType } from "react-router-dom";

type Position = { href: string; top: number; mode: number };

// Keep each history entry independent, even when several have the same URL.
const positions = new Map<string, Position>();
export function rememberWork(key: string, link: HTMLAnchorElement, mode: number) {
  positions.set(key, { href: link.getAttribute("href")!, top: link.getBoundingClientRect().top, mode });
  if (positions.size > 20) positions.delete(positions.keys().next().value!);
}

export function useWorkReturn() {
  const { key, pathname } = useLocation();
  const action = useNavigationType();
  return pathname === "/" && action === "POP" ? positions.get(key) : undefined;
}

export function forgetWork(key: string) {
  positions.delete(key);
}

export function hasWorkOrigin(key: string) {
  return positions.has(key);
}
