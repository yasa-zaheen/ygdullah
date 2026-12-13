"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "./icons";
import { ParallaxLayer } from "./parallax";
import { RemotePhoto } from "./remote-photo";
import type { heroSlides } from "@/lib/site";

const SLIDE_MS = 7000;

type Slide = (typeof heroSlides)[number];

export function HeroCarousel({
  slides,
  children,
}: {
  slides: Slide[];
  children: ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const autoplay = playing && !hovering && !reduceMotion;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [autoplay, slides.length]);

  const go = (next: number) => {
    setIndex((next + slides.length) % slides.length);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[128svh] overflow-hidden md:min-h-[136svh]"
      aria-roledescription="carousel"
      aria-label="Featured homes"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <ParallaxLayer
        strength={2.6}
        className="absolute -top-[40%] -bottom-[50%] inset-x-0"
      >
        {slides.map((slide, slideIndex) => {
          const active = slideIndex === index;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
                active ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={!active}
            >
              <RemotePhoto
                src={slide.src}
                alt={active ? slide.alt : ""}
                priority={slideIndex === 0}
                loading="eager"
                sizes="100vw"
                className={`object-cover ${
                  active && !reduceMotion ? "hero-ken" : ""
                }`}
              />
            </div>
          );
        })}
      </ParallaxLayer>

      <div className="absolute inset-0 bg-ink/30" />

      <div className="relative z-10 min-h-[calc(100svh-5.5rem)]">
        <ParallaxLayer strength={-0.55} className="h-full">
          {children}
        </ParallaxLayer>

        <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 pb-5 md:px-8">
          <div className="flex items-center gap-2">
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show photo ${slideIndex + 1} of ${slides.length}`}
                aria-current={slideIndex === index ? true : undefined}
                onClick={() => go(slideIndex)}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                  slideIndex === index
                    ? "w-8 bg-on-dark"
                    : "w-2.5 bg-on-dark/40 hover:bg-on-dark/70"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              onClick={() => setPlaying((value) => !value)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-on-dark/30 text-on-dark transition-opacity duration-200 hover:opacity-80"
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => go(index - 1)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-on-dark/30 text-on-dark transition-opacity duration-200 hover:opacity-80"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => go(index + 1)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-on-dark/30 text-on-dark transition-opacity duration-200 hover:opacity-80"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
        <div className="h-px bg-on-dark/20">
          {autoplay ? (
            <div key={index} className="hero-progress h-px bg-on-dark/80" />
          ) : (
            <div className="h-px w-0 bg-on-dark/80" />
          )}
        </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Photo {index + 1} of {slides.length}: {slides[index]?.alt}
      </p>
    </section>
  );
}
