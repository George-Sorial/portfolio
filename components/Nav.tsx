"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/about";
import { asset } from "@/lib/asset";

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
];

function CvButton({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href={asset(site.cvPath)}
      download
      onClick={onClick}
      className="inline-flex h-12 items-center gap-2 bg-gold-400 px-5 text-[15px] font-medium text-navy-900 transition-colors duration-200 ease-out hover:bg-[#d6ba85]"
    >
      CV <span aria-hidden>↓</span>
      <span className="sr-only">(PDF download)</span>
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const overlay = overlayRef.current;
    const focusables = () =>
      Array.from(overlay?.querySelectorAll<HTMLElement>("a[href], button") ?? []);
    focusables()[1]?.focus(); // first nav link (index 0 is the Close button)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => window.innerWidth >= 768 && setOpen(false);

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  return (
    <header className="on-navy sticky top-0 z-40 bg-navy-900 text-on-navy">
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="font-serif text-[22px] leading-none tracking-[-0.01em] text-on-navy whitespace-nowrap"
        >
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          <ul className="flex items-center gap-8">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-[15px] text-on-navy-muted transition-colors duration-200 ease-out hover:text-on-navy"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <CvButton />
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-12 items-center gap-3 px-1 text-[15px] font-medium text-on-navy md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          Menu
          <span aria-hidden className="flex w-5 flex-col gap-[5px]">
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current" />
          </span>
        </button>
      </div>

      {open && (
        <div
          ref={overlayRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="on-navy fixed inset-0 z-50 flex flex-col bg-navy-900 text-on-navy md:hidden"
        >
          <div className="container-page flex h-[72px] items-center justify-between border-b border-navy-line">
            <span className="font-serif text-[22px] leading-none tracking-[-0.01em]">{site.name}</span>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-12 items-center gap-3 px-1 text-[15px] font-medium"
            >
              Close <span aria-hidden className="text-[20px] leading-none">×</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="container-page flex flex-1 flex-col pt-10 pb-12">
            <ul className="border-t border-navy-line">
              {LINKS.map((l) => (
                <li key={l.href} className="border-b border-navy-line">
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-5 font-serif text-[36px] leading-none tracking-[-0.015em]"
                  >
                    {l.label}
                    <span aria-hidden className="text-[20px] text-gold-400">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <CvButton onClick={() => setOpen(false)} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
