"use client";

import { useSyncExternalStore } from "react";
import { Layout } from "@/Design/Tokens";

function Subscribe(OnChange: () => void) {
  window.addEventListener("resize", OnChange);
  return () => window.removeEventListener("resize", OnChange);
}

/** The window's inner width in px. The static export renders at the default window width. */
export function useWindowWidth(): number {
  return useSyncExternalStore(
    Subscribe,
    () => window.innerWidth,
    () => Layout.DefaultWindowWidth,
  );
}
