"use client";

import { useState, useEffect, useRef } from "react";

export function BackgroundPreview() {
  const [active, setActive] = useState<string>("none");
  const scrollY = useRef(0);

  useEffect(() => {
    // Remove all background classes first
    document.documentElement.classList.remove(
      "bg-topo",
      "bg-local-grid",
      "bg-spotlight-mesh",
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
              "bg-topo",
              "bg-local-grid",
              "bg-spotlight-mesh",
            );
          }}
          onMouseLeave={() => {
            if (active !== "none") document.documentElement.classList.add(active);
          }}
        >
          <span className="preview-dot" /> None
        </button>
        <button
          onClick={() => setActive("bg-topo")}
          className={`preview-option ${active === "bg-topo" ? "active" : ""}`}
          onMouseEnter={() => {
            document.documentElement.classList.remove(
              "bg-topo",
              "bg-local-grid",
              "bg-spotlight-mesh",
            );
            document.documentElement.classList.add("bg-topo");
          }}
          onMouseLeave={() => {
            if (active !== "bg-topo") {
              document.documentElement.classList.remove(
                "bg-topo",
                "bg-local-grid",
                "bg-spotlight-mesh",
              );
              if (active) document.documentElement.classList.add(active);
            }
          }}
        >
          <span className="preview-dot a" /> A: Topographic Map
        </button>
        <button
          onClick={() => setActive("bg-local-grid")}
          className={`preview-option ${active === "bg-local-grid" ? "active" : ""}`}
          onMouseEnter={() => {
            document.documentElement.classList.remove(
              "bg-topo",
              "bg-local-grid",
              "bg-spotlight-mesh",
            );
            document.documentElement.classList.add("bg-local-grid");
          }}
          onMouseLeave={() => {
            if (active !== "bg-local-grid") {
              document.documentElement.classList.remove(
                "bg-topo",
                "bg-local-grid",
                "bg-spotlight-mesh",
              );
              if (active) document.documentElement.classList.add(active);
            }
          }}
        >
          <span className="preview-dot b" /> B: Local Search Grid
        </button>
        <button
          onClick={() => setActive("bg-spotlight-mesh")}
          className={`preview-option ${active === "bg-spotlight-mesh" ? "active" : ""}`}
          onMouseEnter={() => {
            document.documentElement.classList.remove(
              "bg-topo",
              "bg-local-grid",
              "bg-spotlight-mesh",
            );
            document.documentElement.classList.add("bg-spotlight-mesh");
          }}
          onMouseLeave={() => {
            if (active !== "bg-spotlight-mesh") {
              document.documentElement.classList.remove(
                "bg-topo",
                "bg-local-grid",
                "bg-spotlight-mesh",
              );
              if (active) document.documentElement.classList.add(active);
            }
          }}
        >
          <span className="preview-dot c" /> C: Ambient Spotlight Mesh
        </button>
      </div>
    </div>
  );
}
