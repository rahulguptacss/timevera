"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import type { HeaderData } from "../../types";

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(data.links[0]?.href ?? "");
  const [scrolled, setScrolled] = useState(false);
  const isClickScrolling = useRef(false);

  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    setActive(href);
    isClickScrolling.current = true;
    setOpen(false);

    const id = href.slice(1);
    const headerOffset = 80;

    if (id === data.links[0]?.href.replace("#", "")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }

    window.history.replaceState(null, "", href);

    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 850);
  };

  useEffect(() => {
    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        setScrolled(window.scrollY > 24);
        if (isClickScrolling.current) return;

        const marker = window.scrollY + 130;
        for (let i = data.links.length - 1; i >= 0; i--) {
          const href = data.links[i].href;
          const el = document.getElementById(href.replace("#", ""));
          if (el && el.offsetTop <= marker) {
            setActive(href);
            break;
          }
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [data.links]);

  return (
    <>
      {/* 1. Top Horology Salon Bar (Hidden on mobile; visible md+) */}
      {data.top_bar && (
        <div className="hidden md:block relative z-40 bg-[#10241c] text-stone-200 text-[11px] tracking-wide py-2 border-b border-[#b89348]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {data.top_bar.address && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#d4af64] shrink-0" />
                  <span>{data.top_bar.address}</span>
                </div>
              )}
              {data.top_bar.hours && (
                <>
                  <span className="hidden lg:inline-block h-3 w-px bg-[#b89348]/40" aria-hidden="true" />
                  <div className="hidden lg:flex items-center gap-1.5 text-stone-300">
                    <Clock className="w-3.5 h-3.5 text-[#d4af64] shrink-0" />
                    <span>{data.top_bar.hours}</span>
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center gap-4">
              {data.top_bar.phone && (
                <a
                  href={data.top_bar.phone_href}
                  className="inline-flex items-center gap-1.5 hover:text-[#d4af64] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#d4af64] shrink-0" />
                  <span>{data.top_bar.phone}</span>
                </a>
              )}
              {data.top_bar.email && (
                <>
                  <span className="h-3 w-px bg-[#b89348]/40" aria-hidden="true" />
                  <a
                    href={data.top_bar.email_href}
                    className="inline-flex items-center gap-1.5 hover:text-[#d4af64] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#d4af64] shrink-0" />
                    <span>{data.top_bar.email}</span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. Sticky Swiss Watch Maison Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 h-[72px] sm:h-[78px] flex items-center ${
          scrolled
            ? "bg-[#173127]/95 backdrop-blur-md shadow-lg shadow-[#10241c]/30 border-b border-[#b89348]/40"
            : "bg-[#173127] border-b border-[#b89348]/30"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-4">
          {/* Left Logo */}
          <a
            href={data.links[0]?.href ?? ""}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(data.links[0]?.href ?? "");
            }}
            aria-label={data.logo_text}
            className="flex items-center shrink-0 py-1"
          >
            <img
              src={data.logo}
              alt={data.logo_text}
              className="h-14 sm:h-16 md:h-[68px] w-auto object-contain"
            />
          </a>

          {/* Center Haute-Horlogerie Uppercase Wide-Tracked Menu */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {data.links.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className={`relative py-2 text-[11px] xl:text-[11.5px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? "text-[#d4af64]"
                      : "text-stone-200 hover:text-[#d4af64]"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="timevera-maison-rule"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#d4af64]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Tailored Sharp Luxury CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={data.button_href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(data.button_href);
              }}
              className="inline-flex items-center gap-2 rounded-sm border border-[#b89348] bg-[#b89348] hover:bg-[#d4af64] hover:border-[#d4af64] text-[#10241c] px-4 sm:px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-colors group"
            >
              <span>{data.button_text}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? data.close_menu_aria : data.menu_toggle_aria}
              aria-expanded={open}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-sm border border-[#b89348]/40 bg-[#10241c] text-[#d4af64] hover:border-[#d4af64] transition-colors cursor-pointer"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-[#10241c]/60 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ y: "-100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              className="fixed top-0 inset-x-0 z-50 bg-[#173127] border-b border-[#b89348]/40 shadow-2xl p-5 sm:p-6 lg:hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#b89348]/25">
                <img
                  src={data.logo}
                  alt={data.logo_text}
                  className="h-14 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={data.close_menu_aria}
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#b89348]/40 bg-[#10241c] text-[#d4af64]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-4 flex flex-col gap-1">
                {data.links.map((link) => {
                  const isActive = active === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className={`flex items-center justify-between rounded-sm px-4 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                        isActive
                          ? "bg-[#10241c] text-[#d4af64] border border-[#b89348]/40"
                          : "text-stone-200 hover:bg-[#10241c]/60 hover:text-[#d4af64]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#b89348]/25 flex flex-col gap-2 text-xs text-stone-200">
                <a
                  href={data.phone_href}
                  className="flex items-center gap-2.5 py-2.5 px-3 rounded-sm bg-[#10241c] border border-[#b89348]/25 font-semibold text-white"
                >
                  <Phone className="w-4 h-4 text-[#d4af64]" />
                  <span>{data.phone}</span>
                </a>
                {data.top_bar?.email && (
                  <a
                    href={data.top_bar.email_href}
                    className="flex items-center gap-2.5 py-2.5 px-3 rounded-sm bg-[#10241c] border border-[#b89348]/25 text-stone-200"
                  >
                    <Mail className="w-4 h-4 text-[#d4af64]" />
                    <span>{data.top_bar.email}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
