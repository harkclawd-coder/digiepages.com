"use client";

import { useState, useEffect, useRef } from "react";

export function BackgroundPreview() {
  const [active, setActive] = useState<string>("none");
  const scrollY = useRef(0);

  useEffect(() => {
    document.documentElement.classList.remove(
      "bg-radar-map",
      "bg-city-grid",
      "bg-spotlight-beams",
    );
    if (active !== "none") {
      document.documentElement.classList.add(active);
    }
  }, [active]);

  // Scroll-reactive animation loop
  useEffect(() => {
    const handleScroll = () => {
      scrollY.current = window.scrollY;
      document.documentElement.style.setProperty(
        "--scroll-y",
        `${scrollY.current}px`,
      );
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="preview-banner">
      <div className="text-[10px] font-semibold text-muted uppercase tracking-wider mb-1">
        Background Preview
      </div>
      <div className="flex flex-col gap-1">
        <button
          onClick={() => setActive("none")}
          className={`preview-option ${active === "none" ? "active" : ""}`}
          onMouseEnter={() => {
            document.documentElement.classList.remove(
              "bg-radar-map",
              "bg-city-grid",
              "bg-spotlight-beams",
            );
          }}
          onMouseLeave={() => {
            if (active !== "none") document.documentElement.classList.add(active);
          }}
        >
          <span className="preview-dot" /> None
        </button>
        <button
          onClick={() => setActive("bg-radar-map")}
          className={`preview-option ${active === "bg-radar-map" ? "active" : ""}`}
          onMouseEnter={() => {
            document.documentElement.classList.remove(
              "bg-radar-map",
              "bg-city-grid",
              "bg-spotlight-beams",
            );
            document.documentElement.classList.add("bg-radar-map");
          }}
          onMouseLeave={() => {
            if (active !== "bg-radar-map") {
              document.documentElement.classList.remove(
                "bg-radar-map",
                "bg-city-grid",
                "bg-spotlight-beams",
              );
              if (active) document.documentElement.classList.add(active);
            }
          }}
        >
          <span className="preview-dot a" /> A: Local Radar & Map Pins
        </button>
        <button
          onClick={() => setActive("bg-city-grid")}
          className={`preview-option ${active === "bg-city-grid" ? "active" : ""}`}
          onMouseEnter={() => {
            document.documentElement.classList.remove(
              "bg-radar-map",
              "bg-city-grid",
              "bg-spotlight-beams",
            );
            document.documentElement.classList.add("bg-city-grid");
          }}
          onMouseLeave={() => {
            if (active !== "bg-city-grid") {
              document.documentElement.classList.remove(
                "bg-radar-map",
                "bg-city-grid",
                "bg-spotlight-beams",
              );
              if (active) document.documentElement.classList.add(active);
            }
          }}
        >
          <span className="preview-dot b" /> B: Interactive City Street & Map Grid
        </button>
        <button
          onClick={() => setActive("bg-spotlight-beams")}
          className={`preview-option ${active === "bg-spotlight-beams" ? "active" : ""}`}
          onMouseEnter={() => {
            document.documentElement.classList.remove(
              "bg-radar-map",
              "bg-city-grid",
              "bg-spotlight-beams",
            );
            document.documentElement.classList.add("bg-spotlight-beams");
          }}
          onMouseLeave={() => {
            if (active !== "bg-spotlight-beams") {
              document.documentElement.classList.remove(
                "bg-radar-map",
                "bg-city-grid",
                "bg-spotlight-beams",
              );
              if (active) document.documentElement.classList.add(active);
            }
          }}
        >
          <span className="preview-dot c" /> C: Spotlight Beams & Floating Metric Cards
        </button>
      </div>
    </div>
  );
}
