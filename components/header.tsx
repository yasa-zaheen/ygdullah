"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";
import { agent, nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-on-dark/10 bg-ink-band text-on-dark">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 md:h-[5.5rem] md:px-8">
        <Link
          href="/"
          className="min-w-0 cursor-pointer text-on-dark/70 transition-opacity duration-200 hover:opacity-70"
        >
          <span className="font-display block truncate text-[1.35rem] leading-none font-light tracking-tight text-on-dark md:text-[1.6rem]">
            {agent.name}
          </span>
          <span className="mt-1 block text-caption tracking-[0.14em] uppercase">
            {agent.title} · Team ROVI
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`cursor-pointer text-ui transition-opacity duration-200 hover:opacity-70 ${
                  active ? "text-on-dark" : "text-on-dark/70"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={agent.phoneHref}
            className="hidden min-h-11 cursor-pointer items-center rounded-full bg-primary px-5 text-button text-on-primary transition-opacity duration-200 hover:opacity-90 md:inline-flex"
          >
            <span className="lg:hidden">Call</span>
            <span className="hidden lg:inline">Call {agent.phone}</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-on-dark/30 text-on-dark md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-on-dark/10 bg-ink-band px-5 py-6 md:hidden"
        >
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 cursor-pointer items-center text-body text-on-dark"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={agent.phoneHref}
              className="mt-4 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-primary px-5 text-button text-on-primary"
            >
              Call {agent.phone}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
