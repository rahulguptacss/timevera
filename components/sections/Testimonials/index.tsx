"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import type { TestimonialsSectionData } from "../../types";

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

export default function Testimonials({
  data,
}: {
  data: TestimonialsSectionData;
}) {
  const items = data.items;
  const total = items.length;

  const [cardsPerView, setCardsPerView] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const shouldSlide = total > cardsPerView;
  const maxIndex = shouldSlide ? Math.max(0, total - cardsPerView) : 0;
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const nextSlide = useCallback(() => {
    if (!shouldSlide) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [shouldSlide, maxIndex]);

  const prevSlide = useCallback(() => {
    if (!shouldSlide) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [shouldSlide, maxIndex]);

  useEffect(() => {
    if (!shouldSlide || isPaused || data.autoplay_ms <= 0) return;
    const timer = window.setInterval(() => {
      nextSlide();
    }, data.autoplay_ms);
    return () => window.clearInterval(timer);
  }, [shouldSlide, isPaused, data.autoplay_ms, nextSlide]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (!shouldSlide) return;
    if (info.offset.x < -40 || info.velocity.x < -250) {
      nextSlide();
    } else if (info.offset.x > 40 || info.velocity.x > 250) {
      prevSlide();
    }
  };

  return (
    <section
      id={data.id}
      className="relative py-16 sm:py-20 bg-[#173127] text-white overflow-hidden"
    >
      {/* Subtle radial gold ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-[#b89348]/8 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: SLIDE_EASE }}
          className="text-center max-w-3xl mx-auto pb-10 border-b border-[#b89348]/25"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#10241c] border border-[#b89348]/40 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af64]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4af64]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
            {data.title}{" "}
            <span className="text-[#d4af64] italic font-normal">
              {data.title_highlight}
            </span>
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-stone-300 leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Responsive Auto-Slide Patron Dossier Carousel */}
        <div
          className="mt-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="overflow-hidden -mx-3 py-2">
            <motion.div
              animate={{
                x: shouldSlide
                  ? `-${clampedIndex * (100 / cardsPerView)}%`
                  : "0%",
              }}
              transition={{ duration: 0.72, ease: SLIDE_EASE }}
              drag={shouldSlide ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragEnd={handleDragEnd}
              className={`flex ${
                shouldSlide ? "touch-pan-y cursor-grab active:cursor-grabbing" : ""
              }`}
            >
              {items.map((item, idx) => (
                <div
                  key={item.name}
                  className="shrink-0 w-full md:w-1/2 lg:w-1/3 px-3"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: SLIDE_EASE,
                    }}
                    whileHover={{ y: -5 }}
                    className="h-full group relative rounded-sm bg-[#10241c] border border-[#b89348]/30 hover:border-[#d4af64] p-6 sm:p-7 flex flex-col justify-between shadow-xl transition-all duration-300 overflow-hidden select-none"
                  >
                    {/* Hover Top Gold Line */}
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-0.5 bg-[#d4af64] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    />

                    <div>
                      {/* Rating & Quote Watermark */}
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-1 text-[#d4af64]">
                          {Array.from({ length: item.rating }).map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className="w-3.5 h-3.5 fill-current"
                            />
                          ))}
                        </div>
                        <Quote className="w-6 h-6 text-[#b89348]/45 group-hover:text-[#d4af64]/80 transition-colors" />
                      </div>

                      {/* Quote Copy */}
                      <blockquote className="font-serif text-base sm:text-[17px] leading-relaxed text-stone-100">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>

                      {/* Acquisition Tag */}
                      <div className="mt-5">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#173127] border border-[#b89348]/30 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d4af64]">
                          {item.acquisition}
                        </span>
                      </div>
                    </div>

                    {/* Patron Profile Footer */}
                    <div className="mt-6 pt-5 border-t border-[#b89348]/20 flex items-center gap-3.5">
                      <div className="relative w-12 h-12 rounded-sm overflow-hidden border border-[#b89348]/50 shrink-0 bg-[#173127]">
                        <Image
                          src={item.avatar}
                          alt={item.name}
                          fill
                          draggable={false}
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="font-serif text-base font-semibold text-white truncate">
                          {item.name}
                        </div>
                        <p className="text-xs text-stone-400 truncate mt-0.5">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </div>
              ))}
            </motion.div>
          </div>

          {shouldSlide && (
            <div className="mt-7 pt-5 border-t border-[#b89348]/20 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => {
                  const isActive = dotIdx === clampedIndex;
                  return (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setCurrentIndex(dotIdx)}
                      aria-label={items[dotIdx]?.name}
                      className={`h-1.5 rounded-sm transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-9 bg-[#d4af64]"
                          : "w-2.5 bg-white/20 hover:bg-[#d4af64]/60"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={prevSlide}
                  aria-label={data.prev_aria}
                  className="w-10 h-10 rounded-sm bg-[#10241c] border border-[#b89348]/35 text-white hover:bg-[#d4af64] hover:border-[#d4af64] hover:text-[#10241c] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={nextSlide}
                  aria-label={data.next_aria}
                  className="w-10 h-10 rounded-sm bg-[#10241c] border border-[#b89348]/35 text-white hover:bg-[#d4af64] hover:border-[#d4af64] hover:text-[#10241c] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
