"use client";

import { useEffect, useState } from "react";

type BgId = "none" | "radar" | "city" | "beams";

const OPTIONS: { id: BgId; label: string; dot: string }[] = [
  { id: "none", label: "None", dot: "" },
  { id: "radar", label: "A: Local Radar & Map Pins", dot: "a" },
  { id: "city", label: "B: Interactive City Street & Map Grid", dot: "b" },
  { id: "beams", label: "C: Spotlight Beams & Floating Metric Cards", dot: "c" },
];

export function BackgroundPreview() {
  const [active, setActive] = useState<BgId>("beams");
  const [hover, setHover] = useState<BgId | null>(null);
  const shown = hover ?? active;

  useEffect(() => {
    const root = document.documentElement;
    if (shown === "none") delete root.dataset.bg;
    else root.dataset.bg = shown;
    return () => {
      delete root.dataset.bg;
    };
  }, [shown]);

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
    <>
      <div className="bg-preview" aria-hidden="true">
        <div className="bg-preview-art" />
        <span className="bg-pin bg-pin-1" />
        <span className="bg-pin bg-pin-2" />
        <span className="bg-pin bg-pin-3" />
        <span className="bg-pin bg-pin-4" />
        <span className="bg-block bg-block-1" />
        <span className="bg-block bg-block-2" />
        <span className="bg-block bg-block-3" />
        <div className="bg-metric bg-metric-1">
          <span className="bg-metric-label">Local</span>
          <span className="bg-metric-bar" />
        </div>
        <div className="bg-metric bg-metric-2">
          <span className="bg-metric-label">Regional</span>
          <span className="bg-metric-bar" />
        </div>
        <div className="bg-metric bg-metric-3">
          <span className="bg-metric-label">National</span>
          <span className="bg-metric-bar" />
        </div>
      </div>
      <div className="preview-banner" role="group" aria-label="Background preview">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-muted mb-1">
          Background Preview
        </div>
        <div className="flex flex-col gap-1">
          {OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active === opt.id}
              onClick={() => setActive(opt.id)}
              onMouseEnter={() => setHover(opt.id)}
              onMouseLeave={() => setHover((current) => (current === opt.id ? null : current))}
              className={`preview-option ${active === opt.id ? "active" : ""}`}
            >
              <span className={`preview-dot${opt.dot ? ` ${opt.dot}` : ""}`} /> {opt.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
