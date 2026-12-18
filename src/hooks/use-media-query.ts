"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Custom hook to track whether a CSS media query matches the current viewport.
 * Fully SSR-safe and updates automatically on window resize.
 *
 * @param query - The CSS media query string (e.g. "(min-width: 768px)")
 * @param defaultValue - Initial value before mounting (default: false)
 * @returns boolean indicating if the media query matches
 *
 * @example
 * ```tsx
 * const isDesktop = useMediaQuery("(min-width: 1024px)");
 * const isDark = useMediaQuery("(prefers-color-scheme: dark)");
 * ```
 */
export function useMediaQuery(query: string, defaultValue = false): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (typeof window === "undefined" || !("matchMedia" in window)) {
        return () => {};
      }
      const mediaQueryList = window.matchMedia(query);
      if ("addEventListener" in mediaQueryList) {
        mediaQueryList.addEventListener("change", onChange);
        return () => mediaQueryList.removeEventListener("change", onChange);
      }
      // Compatibility with older Safari / WebKit engines
      const legacy = mediaQueryList as unknown as {
        addListener: (cb: () => void) => void;
        removeListener: (cb: () => void) => void;
      };
      legacy.addListener(onChange);
      return () => legacy.removeListener(onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () =>
      typeof window !== "undefined" && "matchMedia" in window
        ? window.matchMedia(query).matches
        : defaultValue,
    () => defaultValue
  );
}

export default useMediaQuery;
