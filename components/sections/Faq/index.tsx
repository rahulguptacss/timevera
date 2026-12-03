"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Minus, Plus } from "lucide-react";
import type { FaqSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Faq({ data }: { data: FaqSectionData }) {
  const [selectedCategory, setSelectedCategory] = useState(
    data.categories[0] ?? ""
  );
  const [openIdx, setOpenIdx] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const filteredItems =
    selectedCategory === data.categories[0]
      ? data.items
      : data.items.filter((item) => item.category === selectedCategory);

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
      className="relative py-16 sm:py-20 bg-[#f6f4ee] border-t border-[#173127]/10 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Intro & Concierge Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-white border border-[#b89348]/40 mb-4">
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

            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              {data.subtitle}
            </p>

            {/* Concierge Dossier Callout */}
            <div className="mt-8 rounded-sm bg-[#10241c] text-white p-6 sm:p-7 border border-[#b89348]/35 shadow-xl relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#b89348]/10 blur-2xl"
              />
              <h3 className="font-serif text-xl font-semibold text-white">
                {data.support_box.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
                {data.support_box.subtitle}
              </p>
              <a
                href={data.support_box.button_href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(data.support_box.button_href);
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#b89348] hover:bg-[#d4af64] text-[#10241c] px-5 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors group"
              >
                <span>{data.support_box.button_text}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Filter Tabs & Architectural Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="lg:col-span-7"
          >
            {/* Mobile Category Dropdown (< sm) */}
            <div ref={dropdownRef} className="sm:hidden relative mb-5">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={mobileMenuOpen}
                className="w-full px-4 py-3 rounded-sm bg-white border border-[#b89348]/45 text-[#173127] text-sm font-semibold flex items-center justify-between gap-2 shadow-sm cursor-pointer"
              >
                <span className="truncate">{selectedCategory}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#b89348] shrink-0 transition-transform duration-200 ${
                    mobileMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {mobileMenuOpen && (
                  <motion.div
                    role="listbox"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 right-0 mt-2 z-30 rounded-sm bg-white border border-[#b89348]/45 shadow-xl p-1.5 space-y-1"
                  >
                    {data.categories.map((cat) => {
                      const isSelected = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            setSelectedCategory(cat);
                            setOpenIdx(0);
                            setMobileMenuOpen(false);
                          }}
                          className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-[#173127] text-[#d4af64]"
                              : "text-[#173127] hover:bg-[#f6f4ee]"
                          }`}
                        >
                          <span>{cat}</span>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-[#b89348]" />
                          )}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop & Tablet Category Filter Tabs (sm+) */}
            <div className="hidden sm:flex flex-wrap items-center gap-2 mb-6">
              {data.categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setOpenIdx(0);
                    }}
                    className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#173127] border-[#173127] text-[#d4af64]"
                        : "bg-white border-[#173127]/15 text-[#173127] hover:border-[#b89348]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Architectural Accordion Stack */}
            <div className="rounded-sm border border-[#173127]/15 bg-white divide-y divide-[#173127]/10 shadow-sm">
              {filteredItems.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.question}
                    className={`relative transition-colors ${
                      isOpen ? "bg-[#faf8f4]" : "bg-white hover:bg-[#faf8f4]/60"
                    }`}
                  >
                    {isOpen && (
                      <motion.span
                        layoutId="faqActiveBar"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-[#b89348]"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#9a7732] mb-1">
                          {item.category}
                        </span>
                        <span
                          className={`font-serif text-base sm:text-lg font-semibold leading-snug transition-colors ${
                            isOpen ? "text-[#173127]" : "text-[#173127]/90"
                          }`}
                        >
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`mt-1 w-7 h-7 rounded-sm border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#173127] border-[#173127] text-[#d4af64]"
                            : "bg-[#f6f4ee] border-[#173127]/15 text-[#173127]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pt-0 text-xs sm:text-sm text-stone-600 leading-relaxed">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
