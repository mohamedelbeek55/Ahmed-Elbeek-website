"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { SiteContent } from "@/content/types";
import { IMAGE_PLACEHOLDERS } from "@/content/imagePlaceholders";
import { SectionHeader } from "@/components/ui/SectionEyebrow";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

interface OurWorkSectionProps {
  content: SiteContent;
}

/**
 * "Our Work" gallery: a horizontal, touch-swipeable photo rail on every screen
 * size (snap scrolling, counter, progress line, prev/next arrows), plus an
 * accessible lightbox with focus trap, RTL-aware swipe and adjacent preloading.
 */
export function OurWorkSection({ content }: OurWorkSectionProps) {
  const photos = content.ourWork.photos;
  const isRtl = content.dir === "rtl";
  const [activeSlide, setActiveSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  // Photos load ahead of the swipe: once the section is near the screen, the
  // current slide and the next few are fetched eagerly instead of lazily.
  const LOAD_AHEAD = 4;
  const [nearView, setNearView] = useState(false);
  const [loadedUpTo, setLoadedUpTo] = useState(LOAD_AHEAD);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const carouselRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setLoadedUpTo((prev) => Math.max(prev, activeSlide + LOAD_AHEAD));
  }, [activeSlide]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 20);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        if (isRtl) handlePrev();
        else handleNext();
      } else if (e.key === "ArrowLeft") {
        if (isRtl) handleNext();
        else handlePrev();
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, handleNext, handlePrev, isRtl]);

  // Track position: the "current" photo is the one closest to the reading-start edge.
  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(container).paddingInlineStart) || 0;
    const startEdge = isRtl ? rect.right - pad : rect.left + pad;

    const max = container.scrollWidth - container.clientWidth;
    const ratio = max > 0 ? Math.min(1, Math.abs(container.scrollLeft) / max) : 1;
    setProgress(ratio);

    if (ratio > 0.98) {
      setActiveSlide(photos.length - 1);
      return;
    }
    let closest = 0;
    let closestDist = Infinity;
    slideRefs.current.forEach((btn, idx) => {
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const dist = Math.abs((isRtl ? r.right : r.left) - startEdge);
      if (dist < closestDist) {
        closestDist = dist;
        closest = idx;
      }
    });
    setActiveSlide(closest);
  };

  const scrollToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(photos.length - 1, idx));
    slideRefs.current[clamped]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  };

  const atStart = progress < 0.02;
  const atEnd = progress > 0.98;

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    // Require clear horizontal intent (>= 40px and stronger than vertical drift)
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
    if (isRtl) {
      if (dx > 0) handleNext();
      else handlePrev();
    } else {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const prevIndex =
    activeIndex !== null ? (activeIndex - 1 + photos.length) % photos.length : null;
  const nextIndex =
    activeIndex !== null ? (activeIndex + 1) % photos.length : null;

  return (
    <section
      ref={sectionRef}
      id="our-work"
      aria-labelledby="our-work-heading"
      className="scroll-mt-20 border-y border-line bg-page-alt py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 min-[390px]:px-5 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            eyebrow={content.ourWork.eyebrow}
            heading={content.ourWork.heading}
            headingId="our-work-heading"
          />
        </RevealOnScroll>

        {/* Horizontal swipe gallery: native touch/trackpad scrolling with snap points,
            arrows for mouse users. The track bleeds to the screen edge so the next
            photo peeks in and invites a swipe. */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 pb-1 min-[390px]:-mx-5 min-[390px]:scroll-px-5 min-[390px]:px-5 sm:-mx-6 sm:scroll-px-6 sm:gap-4 sm:px-6 lg:-mx-8 lg:mt-12 lg:scroll-px-8 lg:gap-5 lg:px-8"
        >
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              type="button"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                setActiveIndex(index);
              }}
              aria-label={`${content.ourWork.lightbox.openLabel}: ${photo.alt}`}
              className="group relative w-[78%] shrink-0 snap-start overflow-hidden rounded-[16px] border border-line bg-card text-start transition-colors duration-200 hover:border-ink/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink sm:w-[46%] lg:w-[31.5%] xl:w-[23.8%]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/10">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 639px) 78vw, (max-width: 1023px) 46vw, (max-width: 1279px) 32vw, 340px"
                  loading={nearView && index <= loadedUpTo ? "eager" : "lazy"}
                  placeholder={IMAGE_PLACEHOLDERS[photo.src] ? "blur" : "empty"}
                  blurDataURL={IMAGE_PLACEHOLDERS[photo.src]}
                  style={{ objectPosition: photo.objectPosition ?? "50% 50%" }}
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />

                <span
                  aria-hidden="true"
                  className="absolute top-2.5 end-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-page/70 text-ink backdrop-blur-sm transition-all duration-200 group-hover:border-btn group-hover:bg-btn group-hover:text-btn-ink lg:opacity-0 lg:group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" strokeWidth={1.85} />
                </span>
              </div>
            </button>
          ))}
        </div>

        {photos.length > 1 && (
          <div
            role="group"
            aria-label={content.ourWork.carouselDotsLabel}
            className="mt-6 flex items-center gap-4 sm:gap-6"
          >
            <bdi
              dir="ltr"
              aria-live="polite"
              className="shrink-0 text-[14px] font-bold tabular-nums text-ink"
            >
              {String(activeSlide + 1).padStart(2, "0")}
              <span className="text-body"> / {String(photos.length).padStart(2, "0")}</span>
            </bdi>

            <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
              <div
                className="absolute inset-y-0 start-0 rounded-full bg-ink transition-[width] duration-200"
                style={{ width: `${Math.max(8, progress * 100)}%` }}
              />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                disabled={atStart}
                aria-label={content.ourWork.lightbox.prevLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink/45 hover:bg-ink/5 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent"
              >
                {isRtl ? (
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(atEnd ? photos.length - 1 : activeSlide + 1)}
                disabled={atEnd}
                aria-label={content.ourWork.lightbox.nextLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink/45 hover:bg-ink/5 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent"
              >
                {isRtl ? (
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Accessible Lightbox Viewer */}
      {activeIndex !== null && photos[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[activeIndex].alt}
          className="night fixed inset-0 z-50 flex items-center justify-center bg-page/94 p-4 backdrop-blur-md sm:p-6"
          onClick={closeLightbox}
        >
          <div
            ref={dialogRef}
            className="relative w-full max-w-[680px] overflow-hidden rounded-[16px] border border-line bg-page-alt p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.6)] sm:p-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-2 text-[13px] font-bold text-accent tabular-nums">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <bdi dir="ltr">
                  {activeIndex + 1} / {photos.length}
                </bdi>
              </span>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label={content.ourWork.lightbox.closeLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-line-strong bg-card text-ink transition-colors hover:border-ink/30 hover:bg-card-hover"
              >
                <X className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative aspect-square w-full touch-pan-y overflow-hidden rounded-[10px] bg-page"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <Image
                key={photos[activeIndex].id}
                src={photos[activeIndex].src}
                alt={photos[activeIndex].alt}
                fill
                priority
                sizes="(max-width: 768px) 92vw, 660px"
                className="object-contain"
              />

              {/* Preload adjacent slides silently for instant transitions */}
              {prevIndex !== null && prevIndex !== activeIndex && (
                <Image
                  src={photos[prevIndex].src}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 92vw, 660px"
                  className="pointer-events-none opacity-0"
                />
              )}
              {nextIndex !== null &&
                nextIndex !== activeIndex &&
                nextIndex !== prevIndex && (
                  <Image
                    src={photos[nextIndex].src}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 768px) 92vw, 660px"
                    className="pointer-events-none opacity-0"
                  />
                )}
            </div>

            {photos.length > 1 && (
              <div className="mt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={content.ourWork.lightbox.prevLabel}
                  className="inline-flex h-11 min-w-[44px] flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-line-strong bg-card px-4 text-[14px] font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-card-hover"
                >
                  {isRtl ? (
                    <ChevronRight className="h-4 w-4 text-accent" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="h-4 w-4 text-accent" aria-hidden="true" />
                  )}
                  <span>{content.ourWork.lightbox.prevLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={content.ourWork.lightbox.nextLabel}
                  className="inline-flex h-11 min-w-[44px] flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-line-strong bg-card px-4 text-[14px] font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-card-hover"
                >
                  <span>{content.ourWork.lightbox.nextLabel}</span>
                  {isRtl ? (
                    <ChevronLeft className="h-4 w-4 text-accent" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-accent" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
