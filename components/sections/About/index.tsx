"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import type { AboutSectionData } from "../../types";

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

export default function About({ data }: { data: AboutSectionData }) {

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
      className="relative py-12 sm:py-14 lg:py-16 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: SLIDE_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#173127]/12"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1.5px] bg-[#b89348]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9a7732]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#173127] leading-tight">
              {data.title}{" "}
              <span className="text-[#9a7732]">{data.title_highlight}</span>
            </h2>
          </div>

          <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-md">
            {data.description}
          </p>
        </motion.div>

        {/* Main Watch-Bezel Medallion & Atelier Specs Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Interactive Circular Horology Watch-Dial Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: SLIDE_EASE }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square rounded-full bg-[#f6f4ee] border border-[#173127]/15 p-6 sm:p-8 shadow-sm flex items-center justify-center">
              {/* Dashed Chronometer Minute Ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-[#b89348]/50"
              />

              {/* Center Circular Atelier Photograph */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#173127]/15 shadow-2xl bg-[#173127]">
                <Image
                  src={data.image_primary}
                  alt={data.image_primary_alt}
                  fill
                  sizes="(max-width: 768px) 80vw, 360px"
                  className="object-cover"
                />
              </div>

              {/* Heritage Experience Stamp */}
              <div className="absolute -bottom-2 right-0 sm:right-2 rounded-sm bg-[#173127] text-white px-4 py-3 border border-[#b89348]/55 shadow-xl max-w-[190px]">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#d4af64] leading-none">
                  {data.experience_years}
                </div>
                <p className="text-[10.5px] text-stone-200 mt-1 leading-snug">
                  {data.experience_text}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Hairline Technical Specs, 2x2 Hallmarks & Salon Footer Row */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: SLIDE_EASE }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Technical Specifications Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#173127]/12 rounded-sm overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#173127]/12 bg-[#f6f4ee]">
              {data.specs.map((spec) => (
                <div key={spec.label} className="p-5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9a7732]">
                    {spec.label}
                  </div>
                  <div className="font-serif text-xl font-semibold text-[#173127] mt-1">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Secondary Atelier Strip Thumbnail + Hallmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-1">
              <div className="sm:col-span-5 relative aspect-[4/3] rounded-sm overflow-hidden border border-[#173127]/15 shadow-md bg-[#173127]">
                <Image
                  src={data.image_secondary}
                  alt={data.image_secondary_alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>

              <div className="sm:col-span-7 grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-1 gap-2.5">
                {data.checklist.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 py-2 border-b border-[#173127]/10 last:border-b-0"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#b89348] shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-[#173127]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action & Private Vault Location */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#173127]/12">
              <a
                href={data.action_button_href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(data.action_button_href);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-[#173127] bg-[#173127] hover:bg-transparent text-[#f6f4ee] hover:text-[#173127] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors group"
              >
                <span>{data.action_button_text}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>

              <div className="flex items-center justify-center sm:justify-start gap-3">
                <Compass className="w-5 h-5 text-[#b89348] shrink-0" />
                <div>
                  <div className="text-sm font-bold text-[#173127] leading-none">
                    {data.trust_stat_title}
                  </div>
                  <div className="text-[11px] text-stone-600 mt-0.5">
                    {data.trust_stat_subtitle}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
