"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#menu", label: "Menu" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#room", label: "The Place" },
  { href: "/#catering", label: "Catering" },
  { href: "/#reservations", label: "Visit" },
  { href: "/#holidays", label: "Holidays" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // While the phone menu is open: lock the page behind it, close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled && !open ? "bg-ink/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="font-display text-xl tracking-wide">
          Piccolino
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-sans text-xs uppercase tracking-[0.22em] text-stone transition-colors hover:text-cream"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden btn-ghost btn-md border border-cream/25 px-4 py-2 text-cream/80 hover:border-cream/50 hover:text-cream sm:inline-block"
          >
            Call
          </a>
          <a
            href={site.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold btn-md px-5 py-2.5"
          >
            Order Online
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="phone-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden"
          >
            <span className={`h-px w-6 bg-cream transition-transform duration-300 ${open ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-cream transition-transform duration-300 ${open ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>
    </header>
    {/* Sibling of the header: its backdrop blur would trap a fixed child */}
    {open && (
      <div
        id="phone-menu"
        data-lenis-prevent
        className="fixed inset-0 z-40 overflow-y-auto bg-ink/95 px-6 pb-28 pt-28 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Phone menu" className="flex flex-col">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-cream/10 py-4 font-display text-3xl text-cream transition-colors hover:text-brass"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    )}
    </>
  );
}
