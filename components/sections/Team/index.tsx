"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Award, Briefcase } from "lucide-react";
import type { TeamSectionData } from "../../types";

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

export default function Team({ data }: { data: TeamSectionData }) {
  const members = data.members;
  const total = members.length;

  const [cardsPerView, setCardsPerView] = useState(4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      if (window.innerWidth < 640) {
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
      className="relative py-14 sm:py-16 lg:py-20 bg-[#f6f4ee] border-y border-[#173127]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.55, ease: SLIDE_EASE }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-white border border-[#b89348]/40 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b89348]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#173127]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173127] leading-tight">
            {data.title}{" "}
            <span className="text-[#9a7732] italic font-normal">
              {data.title_highlight}
            </span>
          </h2>

          <p className="mt-2.5 text-stone-600 text-sm sm:text-base leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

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
              {members.map((member, idx) => (
                <div
                  key={member.name}
                  className="shrink-0 w-full sm:w-1/2 lg:w-1/4 px-3"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.06,
                      ease: SLIDE_EASE,
                    }}
                    whileHover={{ y: -5 }}
                    className="h-full group relative bg-white rounded-sm p-2.5 border border-[#173127]/12 hover:border-[#b89348] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col select-none"
                  >
                    {/* Framed Portrait Stage */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-[#10241c]">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        draggable={false}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#10241c]/95 via-[#10241c]/25 to-transparent" />

                      {/* Top Experience Stamp */}
                      <div className="absolute top-3 right-3 flex items-center justify-end">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-[#10241c]/85 backdrop-blur-sm border border-[#b89348]/40 text-[10px] font-bold uppercase tracking-wider text-[#d4af64]">
                          <Award className="w-3 h-3" />
                          <span>{member.experience}</span>
                        </span>
                      </div>

                      {/* Name & Role Overlay */}
                      <div className="absolute bottom-3.5 left-3.5 right-3.5">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4af64]">
                          {member.role}
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-semibold text-white group-hover:text-[#f6e7c1] transition-colors">
                          {member.name}
                        </h3>
                      </div>
                    </div>

                    {/* Passe-partout Specialty Footer */}
                    <div className="pt-3 pb-1.5 px-1.5 flex-1 flex items-center justify-between gap-2">
                      <p className="text-xs text-stone-600 flex items-center gap-2 leading-snug">
                        <Briefcase className="w-3.5 h-3.5 text-[#b89348] shrink-0" />
                        <span>{member.specialty}</span>
                      </p>
                    </div>

                    {/* Bottom Gold Accent Line on Hover */}
                    <span
                      aria-hidden="true"
                      className="block h-0.5 w-full bg-[#b89348] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    />
                  </motion.article>
                </div>
              ))}
            </motion.div>
          </div>

          {shouldSlide && (
            <div className="mt-7 pt-5 border-t border-[#173127]/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => {
                  const isActive = dotIdx === clampedIndex;
                  return (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setCurrentIndex(dotIdx)}
                      aria-label={members[dotIdx]?.name}
                      className={`h-1.5 rounded-sm transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-9 bg-[#173127]"
                          : "w-2.5 bg-[#173127]/20 hover:bg-[#b89348]"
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
                  className="w-10 h-10 rounded-sm bg-white border border-[#173127]/20 text-[#173127] hover:bg-[#173127] hover:border-[#173127] hover:text-[#d4af64] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={nextSlide}
                  aria-label={data.next_aria}
                  className="w-10 h-10 rounded-sm bg-white border border-[#173127]/20 text-[#173127] hover:bg-[#173127] hover:border-[#173127] hover:text-[#d4af64] flex items-center justify-center transition-colors cursor-pointer"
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
