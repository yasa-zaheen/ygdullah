"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Chapter = {
  progress: [number, number]; // [start, end] as 0-1
  content: ReactNode;
};

export function ScrollVideo({
  src,
  poster,
  chapters,
  videoRange = [0.7, 0.9], // Use only first 35% of video by default
}: {
  src: string;
  poster: string;
  chapters: Chapter[];
  videoRange?: [number, number]; // [start, end] as 0-1 of video duration
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);
  const [videoReady, setVideoReady] = useState(false);

  // Refs for smooth lerping
  const targetTimeRef = useRef(0);
  const currentTimeRef = useRef(0);
  const animationRef = useRef(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(media.matches);
    const update = () => setReduceMotion(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Smooth animation loop for video scrubbing
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion || !videoReady) return;

    const lerpFactor = 0.08; // Lower = smoother but slower to catch up

    const animate = () => {
      // Lerp current time towards target
      const diff = targetTimeRef.current - currentTimeRef.current;
      if (Math.abs(diff) > 0.01) {
        currentTimeRef.current += diff * lerpFactor;
        video.currentTime = currentTimeRef.current;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [reduceMotion, videoReady]);

  // Scroll handler to update target time
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || reduceMotion) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrollDistance = sectionHeight - viewportHeight;

      // How far through the pinned section are we?
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / scrollDistance));
      setProgress(p);

      // Set target time for smooth lerping
      if (video.duration && videoReady) {
        const [rangeStart, rangeEnd] = videoRange;
        const rangeSize = rangeEnd - rangeStart;
        targetTimeRef.current = (rangeStart + p * rangeSize) * video.duration;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduceMotion, videoReady, videoRange]);

  const handleVideoLoad = () => setVideoReady(true);

  // Calculate chapter visibility
  const getChapterOpacity = (chapter: Chapter) => {
    const [start, end] = chapter.progress;
    const fadeIn = 0.08;
    const fadeOut = 0.08;

    if (progress < start) return 0;
    if (progress > end) return 0;
    if (progress < start + fadeIn) return (progress - start) / fadeIn;
    if (progress > end - fadeOut) return (end - progress) / fadeOut;
    return 1;
  };

  // Don't render until we know the motion preference (avoids hydration mismatch)
  if (reduceMotion === null) {
    return (
      <section
        className="relative bg-ink-band"
        style={{ minHeight: "100svh" }}
        aria-label="Loading story"
      >
        <div
          className="relative min-h-[100svh] bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${poster})` }}
        >
          <div className="absolute inset-0 bg-ink/50" />
        </div>
      </section>
    );
  }

  if (reduceMotion) {
    // Fallback: static image with all text shown
    return (
      <section className="relative bg-ink-band">
        <div
          className="relative min-h-[80svh] bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${poster})` }}
        >
          <div className="absolute inset-0 bg-ink/50" />
          <div className="relative z-10 mx-auto flex min-h-[80svh] max-w-4xl flex-col items-center justify-center gap-8 px-5 py-20 text-center text-on-dark">
            {chapters.map((chapter, index) => (
              <div key={index}>{chapter.content}</div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative h-[400svh] bg-ink-band"
      aria-label="Scroll through the story"
    >
      {/* Sticky video container */}
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Video */}
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleVideoLoad}
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />

        {/* Overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/30 to-ink/60" />

        {/* Text chapters */}
        <div className="relative z-10 flex h-full items-center justify-center">
          {chapters.map((chapter, index) => {
            const opacity = getChapterOpacity(chapter);
            return (
              <div
                key={index}
                className="absolute inset-0 flex items-center justify-center px-5 transition-opacity duration-200"
                style={{
                  opacity,
                  visibility: opacity > 0.01 ? "visible" : "hidden",
                  transform: `translate3d(0, ${(1 - opacity) * 1.5}rem, 0)`,
                }}
                aria-hidden={opacity < 0.5}
              >
                <div className="max-w-4xl text-center">{chapter.content}</div>
              </div>
            );
          })}
        </div>

        {/* Progress indicator */}
        <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2">
          <div className="flex items-center gap-3 text-on-dark/60">
            <span className="text-caption uppercase tracking-widest">
              Scroll
            </span>
            <div className="h-px w-16 bg-on-dark/30">
              <div
                className="h-px bg-on-dark/80 transition-all duration-100"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
