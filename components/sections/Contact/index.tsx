"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Gem,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import type { ContactSectionData } from "../../types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact({ data }: { data: ContactSectionData }) {
  const [selectedService, setSelectedService] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !selectedService ||
      !subject.trim() ||
      !message.trim()
    ) {
      setError(data.form.error_required);
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 350);
  };

  const handleReset = () => {
    setSelectedService("");
    setDropdownOpen(false);
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setSubject("");
    setMessage("");
    setError("");
    setSubmitted(false);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-sm bg-[#faf8f4] border border-[#173127]/15 focus:border-[#b89348] focus:bg-white focus:outline-none text-sm text-[#173127] placeholder:text-stone-400 transition-colors";

  return (
    <section
      id={data.id}
      className="relative py-16 sm:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#f6f4ee] border border-[#b89348]/40 mb-4">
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

        {/* Unified Two-Tone Concierge Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="rounded-sm border border-[#173127]/15 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-white"
        >
          {/* Left Deep Emerald Salon Dossier */}
          <div className="lg:col-span-5 bg-[#10241c] text-white p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-[#b89348]/10 blur-3xl"
            />

            <div className="relative">
              {/* Salon Visual Frame */}
              <div className="relative h-44 sm:h-48 w-full overflow-hidden rounded-sm border border-[#b89348]/35 bg-[#173127]">
                <Image
                  src={data.info.image}
                  alt={data.info.image_alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10241c] via-[#10241c]/30 to-transparent" />
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#10241c]/90 backdrop-blur-sm border border-[#b89348]/40 text-[10px] font-bold uppercase tracking-wider text-[#d4af64]">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{data.info.salon_badge}</span>
                </div>
              </div>

              <div className="mt-6 divide-y divide-[#b89348]/20 border-y border-[#b89348]/20">
                <div className="py-4 flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm bg-[#173127] border border-[#b89348]/35 flex items-center justify-center text-[#d4af64] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4af64]">
                      {data.info.address_title}
                    </div>
                    <div className="text-sm font-medium text-stone-100 mt-0.5">
                      {data.info.address}
                    </div>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm bg-[#173127] border border-[#b89348]/35 flex items-center justify-center text-[#d4af64] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4af64]">
                      {data.info.hours_title}
                    </div>
                    <div className="text-sm font-medium text-stone-100 mt-0.5">
                      {data.info.hours}
                    </div>
                  </div>
                </div>

                <a
                  href={data.info.phone_href}
                  className="py-4 flex items-start gap-4 group hover:bg-[#173127]/50 transition-colors"
                >
                  <div className="w-9 h-9 rounded-sm bg-[#173127] border border-[#b89348]/35 group-hover:border-[#d4af64] flex items-center justify-center text-[#d4af64] shrink-0 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4af64]">
                      {data.info.phone_title}
                    </div>
                    <div className="text-sm font-medium text-stone-100 group-hover:text-white mt-0.5">
                      {data.info.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={data.info.email_href}
                  className="py-4 flex items-start gap-4 group hover:bg-[#173127]/50 transition-colors"
                >
                  <div className="w-9 h-9 rounded-sm bg-[#173127] border border-[#b89348]/35 group-hover:border-[#d4af64] flex items-center justify-center text-[#d4af64] shrink-0 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4af64]">
                      {data.info.email_title}
                    </div>
                    <div className="text-sm font-medium text-stone-100 group-hover:text-white mt-0.5">
                      {data.info.email}
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <p className="relative mt-7 text-xs text-stone-300 font-medium">
              {data.info.guarantee_badge}
            </p>
          </div>

          {/* Right Bespoke Consultation Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-10">
            <h3 className="font-serif text-2xl font-semibold text-[#173127]">
              {data.form.form_title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-stone-600">
              {data.form.form_subtitle}
            </p>

            {submitted ? (
              <div className="mt-7 p-8 rounded-sm border border-[#b89348]/45 bg-[#faf8f4] text-center">
                <CheckCircle2 className="w-11 h-11 text-[#9a7732] mx-auto mb-3" />
                <h4 className="font-serif text-xl font-semibold text-[#173127]">
                  {data.form.success_title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
                  {data.form.success_message}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 rounded-sm bg-[#173127] hover:bg-[#10241c] text-[#d4af64] px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {data.form.reset_button}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={data.form.first_name_placeholder}
                    aria-label={data.form.first_name_placeholder}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={data.form.last_name_placeholder}
                    aria-label={data.form.last_name_placeholder}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder={data.form.phone_placeholder}
                    aria-label={data.form.phone_placeholder}
                    className={inputClass}
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={data.form.email_placeholder}
                    aria-label={data.form.email_placeholder}
                    className={inputClass}
                  />
                </div>

                {/* Styled Area of Interest Dropdown */}
                <div ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    aria-label={data.form.services_label}
                    className={`w-full px-4 py-3 rounded-sm bg-[#faf8f4] border flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                      dropdownOpen
                        ? "border-[#b89348] bg-white"
                        : "border-[#173127]/15 hover:border-[#b89348]/70"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Gem className="w-4 h-4 text-[#9a7732] shrink-0" />
                      <span
                        className={
                          selectedService
                            ? "text-[#173127] font-medium"
                            : "text-stone-400"
                        }
                      >
                        {selectedService || data.form.services_placeholder}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9a7732] shrink-0 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="listbox"
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 right-0 mt-1.5 z-30 rounded-sm bg-white border border-[#b89348]/45 shadow-2xl p-1.5 space-y-1"
                      >
                        {data.form.services_options.map((opt) => {
                          const isSelected = selectedService === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setSelectedService(opt);
                                setDropdownOpen(false);
                              }}
                              className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[#173127] text-[#d4af64] font-bold"
                                  : "text-[#173127] hover:bg-[#f6f4ee]"
                              }`}
                            >
                              <span>{opt}</span>
                              {isSelected && (
                                <Check className="w-4 h-4 text-[#d4af64] shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={data.form.subject_placeholder}
                  aria-label={data.form.subject_placeholder}
                  className={inputClass}
                />

                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={data.form.message_placeholder}
                  aria-label={data.form.message_placeholder}
                  className={`${inputClass} resize-none`}
                />

                {error && (
                  <p className="text-xs font-semibold text-[#9a7732]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#173127] hover:bg-[#10241c] disabled:opacity-60 text-[#d4af64] border border-[#b89348]/40 px-7 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
                >
                  <span>
                    {loading ? data.form.submit_loading : data.form.submit_button}
                  </span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
