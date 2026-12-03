"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { HeroSectionData } from "../../types";

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero({ data }: { data: HeroSectionData }) {
  const slides = data.slides;
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const current = slides[index] ?? slides[0];
  const isPlaying = !paused;

  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const el = document.getElementById(href.slice(1));
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      window.history.replaceState(null, "", href);
    }
  };

  const nextSlide = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isPlaying || total <= 1 || data.autoplay_ms <= 0) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, data.autoplay_ms);
    return () => window.clearInterval(timer);
  }, [isPlaying, total, data.autoplay_ms, nextSlide]);

  const formattedIndex = String(index + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <section
      id={data.id}
      className="relative bg-[#f6f4ee] text-[#173127] overflow-hidden pt-6 sm:pt-10 lg:pt-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Arch-Topped Editorial Photo Frame + Circular Watch Dial Inset */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[410px]">
              <div className="relative aspect-[4/4.3] w-full rounded-t-full overflow-hidden bg-[#173127] shadow-xl border border-[#173127]/12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: SLIDE_EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.image}
                      alt={current.image_alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 410px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10241c]/35 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Overlapping Circular Watch-Dial Medallion Inset */}
              <div className="hidden min-[380px]:flex absolute -bottom-3 -right-2 sm:-right-6 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-white border border-[#173127]/18 shadow-2xl items-center justify-center p-3 sm:p-4 z-20">
                {/* Dial Roman Ticks Ring */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[#173127]/25"
                />
                <div className="relative w-full h-full rounded-full overflow-hidden border border-[#173127]/15 bg-[#f6f4ee]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${current.id}-inset`}
                      initial={{ opacity: 0, rotate: -6, scale: 0.94 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: SLIDE_EASE }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={current.dial_inset_image}
                        alt={current.dial_inset_alt}
                        fill
                        sizes="144px"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Headline, Actions, Progress Track & Sliding Featured Piece Details */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            <h1 className="leading-none tracking-tight text-[#173127]">
              <span className="block font-serif text-[46px] min-[400px]:text-[56px] sm:text-[72px] lg:text-[82px] font-normal leading-[0.95] tracking-[-0.02em]">
                {data.title_start}
              </span>
              <span className="block font-sans text-[28px] min-[400px]:text-[34px] sm:text-[44px] lg:text-[50px] font-medium tracking-[0.02em] mt-1">
                {data.title_end}
              </span>
            </h1>

            <p className="mt-4 text-[13.5px] sm:text-[15px] text-stone-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
              {data.description}
            </p>

            {/* Primary Pill CTA + Underlined Text Link */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-5">
              <a
                href={data.primary_button_href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(data.primary_button_href);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#173127] hover:bg-[#10241c] text-[#f6f4ee] px-6 py-3 text-xs sm:text-[13px] font-semibold shadow-sm transition-colors group"
              >
                <span>{data.primary_button_text}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={data.secondary_button_href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(data.secondary_button_href);
                }}
                className="text-xs sm:text-[13px] font-semibold text-[#173127] underline underline-offset-4 decoration-[#173127]/60 hover:text-[#9a7732] hover:decoration-[#9a7732] transition-colors"
              >
                {data.secondary_button_text}
              </a>
            </div>

            {/* Stationary Slider Progress Track & Controls */}
            <div className="mt-8 sm:mt-10 flex items-center gap-3 sm:gap-4">
              <span className="text-[11px] font-semibold text-[#173127] tabular-nums shrink-0">
                {formattedIndex}
              </span>

              <div className="relative flex-1 h-[1.5px] bg-[#173127]/15 overflow-hidden">
                <motion.div
                  key={`${index}-${isPlaying ? "play" : "pause"}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isPlaying ? 1 : 0.45 }}
                  transition={{
                    duration: isPlaying ? data.autoplay_ms / 1000 : 0.25,
                    ease: "linear",
                  }}
                  className="absolute inset-0 bg-[#173127] origin-left"
                />
              </div>

              <span className="text-[11px] font-medium text-stone-500 tabular-nums shrink-0">
                {formattedTotal}
              </span>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? data.play_aria : data.pause_aria}
                  className="w-8 h-8 rounded-full border border-[#173127]/20 bg-white/70 hover:border-[#173127] text-[#173127] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {paused ? (
                    <Play className="w-3 h-3 fill-current" />
                  ) : (
                    <Pause className="w-3 h-3" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label={data.prev_aria}
                  className="w-8 h-8 rounded-full border border-[#173127]/20 bg-white/70 hover:bg-[#173127] hover:text-white hover:border-[#173127] text-[#173127] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label={data.next_aria}
                  className="w-8 h-8 rounded-full border border-[#173127]/20 bg-white/70 hover:bg-[#173127] hover:text-white hover:border-[#173127] text-[#173127] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Active Slide Showcase Metadata Bar */}
            <div className="mt-5 pt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: direction * 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -18 }}
                  transition={{ duration: 0.35, ease: SLIDE_EASE }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left"
                >
                  <div>
                    <div className="text-[11px] font-medium text-stone-500">
                      {current.brand}
                    </div>
                    <div className="font-serif text-xl sm:text-2xl font-medium text-[#173127] mt-0.5">
                      {current.name}
                    </div>
                    <p className="text-xs text-stone-500 mt-1">{current.specs}</p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0">
                    <div className="font-serif text-xl sm:text-2xl font-medium text-[#173127] tabular-nums">
                      {current.price}
                    </div>
                    <a
                      href={current.cta_href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(current.cta_href);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#173127]/30 hover:bg-[#173127] hover:text-[#f6f4ee] hover:border-[#173127] text-[#173127] px-4 py-1.5 text-xs font-semibold transition-colors group"
                    >
                      <span>{current.cta_text}</span>
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
