"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ServicesSectionData } from "../../types";

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

export default function Services({ data }: { data: ServicesSectionData }) {
  const items = data.items;
  const total = items.length;

  const [cardsPerView, setCardsPerView] = useState(4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(4);
      }
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const [skipTransition, setSkipTransition] = useState(false);

  const shouldSlide = total > cardsPerView;
  const loopItems = shouldSlide ? [...items, ...items] : items;

  const nextSlide = useCallback(() => {
    if (!shouldSlide) return;
    setSkipTransition(false);
    setCurrentIndex((prev) => prev + 1);
  }, [shouldSlide]);

  const prevSlide = useCallback(() => {
    if (!shouldSlide) return;
    if (currentIndex <= 0) {
      setSkipTransition(true);
      setCurrentIndex(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setSkipTransition(false);
          setCurrentIndex(total - 1);
        });
      });
      return;
    }
    setSkipTransition(false);
    setCurrentIndex((prev) => prev - 1);
  }, [shouldSlide, currentIndex, total]);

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

  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const el = document.getElementById(href.slice(1));
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <section
      id={data.id}
      className="relative py-12 sm:py-14 lg:py-16 bg-[#f6f4ee] border-y border-[#173127]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.55, ease: SLIDE_EASE }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#b89348]/35 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#b89348]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#173127]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173127] leading-tight">
            {data.title}{" "}
            <span className="text-[#9a7732]">{data.title_highlight}</span>
          </h2>

          <p className="mt-2.5 text-stone-600 text-sm sm:text-base leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Continuous Smooth Auto-Sliding Carousel */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="overflow-hidden -mx-3 py-2">
            <motion.div
              animate={{
                x: shouldSlide
                  ? `-${currentIndex * (100 / cardsPerView)}%`
                  : "0%",
              }}
              transition={
                skipTransition
                  ? { duration: 0 }
                  : { duration: 0.72, ease: SLIDE_EASE }
              }
              onAnimationComplete={() => {
                if (currentIndex >= total) {
                  setSkipTransition(true);
                  setCurrentIndex(currentIndex % total);
                }
              }}
              drag={shouldSlide ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragEnd={handleDragEnd}
              className={`flex ${
                shouldSlide ? "touch-pan-y cursor-grab active:cursor-grabbing" : ""
              }`}
            >
              {loopItems.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="shrink-0 w-full md:w-1/2 lg:w-1/4 px-2.5"
                >
                  <motion.a
                    href={item.link_href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.link_href);
                    }}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-25px" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.05,
                      ease: SLIDE_EASE,
                    }}
                    className="h-full group bg-white rounded-2xl border border-[#173127]/10 hover:border-[#b89348] transition-colors duration-300 flex flex-col overflow-hidden select-none"
                  >
                    <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#173127]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        draggable={false}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#10241c] via-[#10241c]/25 to-transparent" />

                      <h3 className="absolute bottom-4 left-4 right-4 font-serif text-xl sm:text-[22px] font-semibold leading-snug text-white">
                        {item.title}
                      </h3>
                    </div>

                    <div className="px-5 py-3.5 flex-1 flex flex-col">
                      <p className="text-xs sm:text-[13.5px] leading-relaxed text-stone-600 flex-1">
                        {item.description}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9a7732]">
                          {item.link_text}
                        </span>
                        <span className="w-8 h-8 border border-[#173127]/15 text-[#173127] group-hover:bg-[#173127] group-hover:border-[#173127] group-hover:text-[#d4af64] flex items-center justify-center transition-colors">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.a>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Redesigned Stationary Watch-Bar Indicators & Sharp Boutique Arrows */}
          {shouldSlide && (
            <div className="mt-7 pt-5 border-t border-[#173127]/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {items.map((item, dotIdx) => {
                  const isActive = dotIdx === currentIndex % total;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSkipTransition(false);
                        setCurrentIndex(dotIdx);
                      }}
                      aria-label={item.title}
                      className={`h-1.5 rounded-sm transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-9 bg-[#173127]"
                          : "w-2.5 bg-[#173127]/20 hover:bg-[#b89348]"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center shrink-0 rounded-full border border-[#173127]/15 bg-white p-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={prevSlide}
                  aria-label={data.prev_aria}
                  className="w-9 h-9 rounded-full text-[#173127] hover:bg-[#173127] hover:text-[#d4af64] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </motion.button>
                <span className="mx-1 h-4 w-px bg-[#173127]/15" />
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={nextSlide}
                  aria-label={data.next_aria}
                  className="w-9 h-9 rounded-full text-[#173127] hover:bg-[#173127] hover:text-[#d4af64] flex items-center justify-center transition-colors cursor-pointer"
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
