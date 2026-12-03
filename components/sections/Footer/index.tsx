"use client";

import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import type { FooterData, LinkType } from "../../types";
import { renderSocialIcon } from "../../ui/SocialIcons";

interface FooterProps {
  data: FooterData;
  menuLinks: LinkType[];
}

export default function Footer({ data, menuLinks }: FooterProps) {
  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const id = href.slice(1);
    if (id === menuLinks[0]?.href.replace("#", "")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
    window.history.replaceState(null, "", href);
  };

  const wordmark = data.logo_text.split(" ")[0];

  return (
    <footer className="relative bg-[#132a21] text-white pt-10 sm:pt-12 pb-6 border-t border-[#b89348]/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Upper 4-Column Maison Grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 border-b border-white/12"
        >
          {/* Brand Crest & Provenance */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={menuLinks[0]?.href ?? ""}
              onClick={(e) => {
                if (menuLinks[0]?.href?.startsWith("#")) {
                  e.preventDefault();
                  scrollTo(menuLinks[0].href);
                }
              }}
              aria-label={data.logo_text}
              className="inline-block"
            >
              <img
                src={data.logo}
                alt={data.logo_text}
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </a>

            <p className="text-xs sm:text-[13px] text-stone-300 leading-relaxed max-w-sm">
              {data.description}
            </p>

            {data.certification_badge && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#173127] border border-[#b89348]/40 text-[11px] text-[#d4af64] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>{data.certification_badge}</span>
              </div>
            )}
          </div>

          {/* Navigation Matrix */}
          <div className="lg:col-span-4 space-y-3.5">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4af64]">
              {data.quick_links_title}
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-[13px] text-stone-200">
              {menuLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith("#")) {
                        e.preventDefault();
                        scrollTo(link.href);
                      }
                    }}
                    className="hover:text-[#d4af64] transition-colors inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Private Salon Details */}
          <div className="md:col-span-2 lg:col-span-3 space-y-3.5">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4af64]">
              {data.contact_title}
            </h4>
            <div className="space-y-2.5 text-xs sm:text-[13px] text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#b89348] shrink-0 mt-0.5" />
                <span>{data.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#b89348] shrink-0" />
                <a
                  href={data.phone_href}
                  className="hover:text-[#d4af64] transition-colors"
                >
                  {data.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#b89348] shrink-0" />
                <a
                  href={data.email_href}
                  className="hover:text-[#d4af64] transition-colors"
                >
                  {data.email}
                </a>
              </div>
              <div className="pt-2 flex items-center gap-2.5">
                {data.socials.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2, scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    aria-label={social.name}
                    className="w-9 h-9 rounded-full border-[1.5px] border-[#b89348]/75 bg-[#173127] text-[#d4af64] hover:bg-[#b89348] hover:border-[#d4af64] hover:text-[#10241c] transition-colors flex items-center justify-center shadow-sm"
                  >
                    {renderSocialIcon(social.name, "w-4 h-4")}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. Signature Editorial Wordmark Band (Inspired by Luxury Watch Maison Footer) */}
        <div className="py-5 sm:py-6 border-b border-white/12 text-center select-none overflow-hidden">
          <div className="font-serif text-4xl sm:text-6xl lg:text-[74px] font-medium uppercase tracking-[0.28em] text-[#f6f4ee]/90 leading-none">
            {wordmark}
          </div>
        </div>

        {/* 3. Centered Copyright Bar */}
        <div className="pt-5 flex items-center justify-center">
          <p className="text-xs text-stone-300 text-center">
            {data.copyright}{" "}
            <a
              href={data.powered_by.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d4af64] hover:underline font-medium transition-colors"
            >
              {data.powered_by.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
