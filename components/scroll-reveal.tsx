"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = ".rise, .media-in, .line-grow";

function isOnscreen(node: Element) {
  const rect = node.getBoundingClientRect();
  const vh = window.innerHeight;
  return rect.bottom > 0 && rect.top < vh;
}

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = [...document.querySelectorAll(SELECTOR)];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }

    const reveal = (node: Element) => node.classList.add("is-in");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px 18% 0px", threshold: 0 },
    );

    nodes.forEach((node) => {
      if (node.classList.contains("is-in")) return;
      if (isOnscreen(node)) reveal(node);
      else io.observe(node);
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
