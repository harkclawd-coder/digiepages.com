"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "@phosphor-icons/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { AUDIT_NOTE, NAV, SITE } from "@/lib/site";
import { Logo } from "./logo";

function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function visibleFocusable(root: ParentNode) {
  return [...root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter((el) => {
    const cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden";
  });
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);
  const lockedScroll = useRef(0);
  const titleId = useId();

  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 8,
    () => false
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      if (restoreFocus.current) {
        buttonRef.current?.focus();
        restoreFocus.current = false;
      }
      return;
    }

    const scrollY = lockedScroll.current;
    const body = document.body;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    panelRef.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        restoreFocus.current = true;
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      const header = panel?.closest("header");
      if (!panel || !header) return;
      const items = visibleFocusable(header);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !header.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.left = previous.left;
      body.style.right = previous.right;
      body.style.width = previous.width;
      body.style.overflow = previous.overflow;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-paper/70 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative z-50 mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-8">
        <Link
          href="/"
          aria-label={`${SITE.name} home`}
          onClick={() => setOpen(false)}
          className="pointer-events-auto flex shrink-0 items-center"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Primary"
          className={`pointer-events-auto hidden items-center gap-1 rounded-full p-1.5 ring-1 backdrop-blur-xl transition-[background-color,box-shadow,ring-color] duration-500 ease-glide lg:flex ${
            scrolled
              ? "bg-surface/85 ring-line shadow-card"
              : "bg-surface/60 ring-transparent"
          }`}
        >
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-base transition-colors duration-300 lg:text-[15px] ${
                  active
                    ? "bg-accent-soft font-medium text-accent-text"
                    : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-accent px-4 no-underline sm:inline-flex"
          >
            <Phone size={16} className="text-on-accent" />
            <span className="text-base font-medium whitespace-nowrap text-on-accent lg:text-[13px]">{SITE.phone}</span>
          </a>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="pointer-events-auto hidden h-11 items-center whitespace-nowrap rounded-full bg-accent px-5 text-base font-medium text-on-accent transition-[transform,background-color] duration-300 ease-glide hover:bg-accent-strong active:scale-[0.97] sm:inline-flex lg:text-[15px]"
          >
            {SITE.cta}
          </Link>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => {
              if (!open) lockedScroll.current = window.scrollY;
              setOpen((v) => !v);
            }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-haspopup="dialog"
            className="pointer-events-auto relative flex h-11 w-11 items-center justify-center rounded-full bg-surface/85 ring-1 ring-line backdrop-blur-xl transition-[transform,background-color] duration-300 ease-glide active:scale-[0.95] lg:hidden"
          >
            <span
              className={`absolute h-[1.5px] w-5 rounded-full bg-ink transition-transform duration-300 ease-glide ${
                open ? "rotate-45" : "-translate-y-[5px]"
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-5 rounded-full bg-ink transition-transform duration-300 ease-glide ${
                open ? "-rotate-45" : "translate-y-[5px]"
              }`}
            />
          </button>
        </div>
      </div>
      <p className="relative z-50 mx-auto hidden max-w-7xl px-4 pb-3 text-base leading-snug text-muted sm:block md:px-8 md:text-sm">
        {AUDIT_NOTE}
      </p>

      <div
        id="mobile-nav"
        ref={panelRef}
        role="dialog"
        aria-modal={open}
        aria-labelledby={titleId}
        inert={!open}
        aria-hidden={open ? undefined : true}
        tabIndex={-1}
        className={`fixed inset-0 z-40 overflow-y-auto overscroll-y-contain bg-paper/85 backdrop-blur-2xl transition-opacity duration-500 ease-glide lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <h2 id={titleId} className="sr-only">
          Menu
        </h2>
        <nav
          aria-label="Mobile"
          className="mx-auto flex min-h-full w-full max-w-7xl flex-col justify-center gap-1 px-6 py-28"
        >
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
              className={`inline-flex min-h-11 items-center border-b border-line py-4 text-3xl font-semibold tracking-tight transition-[transform,opacity] duration-500 ease-glide ${
                open ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`tel:${SITE.phoneTel}`}
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex min-h-11 items-center gap-2 border-t border-line py-3 text-lg font-semibold text-ink no-underline"
          >
            <Phone size={18} className="text-ink" />
            {SITE.phone}
          </a>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? `${100 + NAV.length * 60}ms` : "0ms" }}
            className={`mt-6 inline-flex h-14 items-center justify-center rounded-full bg-accent px-6 text-base font-medium text-on-accent transition-[transform,opacity] duration-500 ease-glide ${
              open ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            {SITE.cta}
          </Link>
          <p
            className={`mt-3 max-w-[28ch] text-base leading-snug text-muted transition-opacity duration-500 ease-glide md:text-sm ${
              open ? "opacity-100" : "opacity-0"
            }`}
          >
            {AUDIT_NOTE}
          </p>
        </nav>
      </div>
    </header>
  );
}
