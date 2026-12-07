"use client";

import { useEffect } from "react";

export function BackgroundPreview() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (reduce.matches) {
        root.style.removeProperty("--scroll-y");
        return;
      }
      root.style.setProperty("--scroll-y", String(window.scrollY));
    };
    apply();
    if (reduce.matches) return;
    window.addEventListener("scroll", apply, { passive: true });
    reduce.addEventListener("change", apply);
    return () => {
      window.removeEventListener("scroll", apply);
      reduce.removeEventListener("change", apply);
      root.style.removeProperty("--scroll-y");
    };
  }, []);

  return (
    <div className="bg-preview" aria-hidden="true">
      <div className="bg-preview-art" />
      <span className="bg-pin bg-pin-1" />
      <span className="bg-pin bg-pin-2" />
      <span className="bg-pin bg-pin-3" />
      <span className="bg-pin bg-pin-4" />
    </div>
  );
}
