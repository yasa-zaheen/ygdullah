"use client";

import { useEffect, useRef, useState } from "react";

export function CountUp({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const decimals = value.includes(".") ? (value.split(".")[1]?.length ?? 0) : 0;
  const target = Number(value);
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !Number.isFinite(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const duration = 1600;
      const origin = performance.now();
      const ease = (t: number) => 1 - (1 - t) ** 3;

      const tick = (now: number) => {
        const t = Math.min(1, (now - origin) / duration);
        setDisplay((target * ease(t)).toFixed(decimals));
        if (t < 1) frame = window.requestAnimationFrame(tick);
        else setDisplay(value);
      };

      setDisplay((0).toFixed(decimals));
      frame = window.requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        run();
        io.disconnect();
      },
      { threshold: 0.45 },
    );

    io.observe(node);
    return () => {
      io.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [decimals, target, value]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      {display}
    </span>
  );
}
