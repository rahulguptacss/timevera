"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Gem,
  ShieldCheck,
  Watch,
} from "lucide-react";
import type { WhyChooseUsSectionData } from "../../types";

function getPillarIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "watch":
      return <Watch className="w-4 h-4" />;
    case "gem":
      return <Gem className="w-4 h-4" />;
    case "award":
      return <Award className="w-4 h-4" />;
    case "shield":
    default:
      return <ShieldCheck className="w-4 h-4" />;
  }
}

export default function WhyChooseUs({ data }: { data: WhyChooseUsSectionData }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = data.items[activeIdx] ?? data.items[0];

  return (
    <section
      id={data.id}
      className="relative py-16 sm:py-20 lg:py-24 bg-[#10241c] text-white overflow-hidden"
    >
      {/* Subtle radial gold ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[460px] h-[460px] rounded-full bg-[#b89348]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 w-[380px] h-[380px] rounded-full bg-[#1b4332]/60 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 border-b border-[#b89348]/25"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#173127] border border-[#b89348]/40 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af64]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4af64]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.12]">
              {data.title}{" "}
              <span className="text-[#d4af64] italic font-normal">
                {data.title_highlight}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              {data.subtitle}
            </p>
          </div>
        </motion.div>

        {/* Main Asymmetric Atelier Stage */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Visual Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="relative flex-1 flex flex-col rounded-sm overflow-hidden border border-[#b89348]/35 bg-[#173127] shadow-2xl">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] w-full overflow-hidden bg-[#0c1b15]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.image || data.image}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.image || data.image}
                      alt={current.image_alt || data.image_alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10241c] via-[#10241c]/20 to-transparent z-10" />

                {/* Top Corner Hallmark Tag */}
                <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#10241c]/85 backdrop-blur-md border border-[#b89348]/40">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4af64]">
                    {current.badge}
                  </span>
                </div>
              </div>

              {/* Bottom Guarantee Strip */}
              <div className="relative z-20 px-5 sm:px-7 py-5 bg-[#142a21] border-t border-[#b89348]/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#d4af64]">
                    {data.showcase_badge}
                  </div>
                  <div className="mt-1.5 flex items-center gap-2.5 text-sm sm:text-base font-medium text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#d4af64] shrink-0" />
                    <span>{current.guarantee_text}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Pillar Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between border border-[#b89348]/25 bg-[#173127]/70 rounded-sm divide-y divide-[#b89348]/20"
          >
            {data.items.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={`relative w-full text-left px-5 sm:px-6 py-5 transition-colors duration-200 cursor-pointer group ${
                    isActive
                      ? "bg-[#1a382c]"
                      : "hover:bg-[#173127]/90"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="whyActiveAccent"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-[#d4af64]"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}

                  <div className="flex items-start gap-4">
                    <div
                      className={`w-9 h-9 rounded-sm flex items-center justify-center shrink-0 border transition-colors ${
                        isActive
                          ? "bg-[#d4af64] border-[#d4af64] text-[#10241c]"
                          : "bg-[#10241c] border-[#b89348]/30 text-[#d4af64] group-hover:border-[#d4af64]"
                      }`}
                    >
                      {getPillarIcon(item.icon)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4af64]">
                          {item.badge}
                        </span>
                        <ArrowUpRight
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isActive
                              ? "text-[#d4af64] translate-x-0.5 -translate-y-0.5"
                              : "text-stone-400 group-hover:text-[#d4af64]"
                          }`}
                        />
                      </div>

                      <h3
                        className={`mt-1 font-serif text-lg font-semibold transition-colors ${
                          isActive ? "text-white" : "text-stone-200 group-hover:text-white"
                        }`}
                      >
                        {item.title}
                      </h3>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: "auto", marginTop: 8 }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.25 }}
                            className="text-xs sm:text-[13px] text-stone-300 leading-relaxed overflow-hidden"
                          >
                            {item.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
