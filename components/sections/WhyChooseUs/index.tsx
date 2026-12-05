"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, CheckCircle2, Gem, ShieldCheck, Watch } from "lucide-react";
import type { WhyChooseUsSectionData } from "../../types";

function getPillarIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "watch":
      return <Watch className="w-3.5 h-3.5" />;
    case "gem":
      return <Gem className="w-3.5 h-3.5" />;
    case "award":
      return <Award className="w-3.5 h-3.5" />;
    case "shield":
    default:
      return <ShieldCheck className="w-3.5 h-3.5" />;
  }
}

export default function WhyChooseUs({ data }: { data: WhyChooseUsSectionData }) {
  return (
    <section
      id={data.id}
      className="relative py-12 sm:py-14 lg:py-16 bg-white border-y border-[#173127]/10 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f6f4ee] border border-[#b89348]/35 mb-3">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.items.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#173127]/10 bg-[#f6f4ee] hover:border-[#b89348] transition-colors duration-300"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#173127]">
                <Image
                  src={item.image || data.image}
                  alt={item.image_alt || data.image_alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10241c]/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#f6f4ee]/95 text-[10px] font-bold uppercase tracking-[0.14em] text-[#173127]">
                  {getPillarIcon(item.icon)}
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-4 py-4">
                <h3 className="font-serif text-lg font-semibold leading-snug text-[#173127]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-stone-600 flex-1">
                  {item.description}
                </p>
                <div className="mt-3 pt-3 border-t border-[#173127]/10 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#9a7732]" />
                  <p className="text-[11.5px] leading-snug text-[#173127]">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a7732] mb-0.5">
                      {data.showcase_badge}
                    </span>
                    {item.guarantee_text}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
