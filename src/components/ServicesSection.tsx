"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Sparkles, ArrowUpRight } from "lucide-react";
import { SERVICE_PACKAGES, ServiceTab } from "@/data/studio";

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const TABS: ServiceTab[] = ["Bridal", "Events & Editorial", "Masterclasses"];

export default function ServicesSection({
  onSelectService,
}: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<ServiceTab>("Bridal");

  const visiblePackages = SERVICE_PACKAGES.filter(
    (pkg) => pkg.tab === activeTab
  );

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-espresso text-silk overflow-hidden"
    >
      {/* Warm ambient glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-plum/25 blur-[140px]" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Header & Animated Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="space-y-3"
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-rosegold font-semibold">
              Bespoke Menu
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-silk leading-[1.05]">
              Tailored Artistry{" "}
              <span className="italic text-rosegold font-light">Experiences</span>
            </h2>
            <p className="max-w-lg text-sm sm:text-base text-champagne/70">
              Every booking includes luxury skin preparation, personalized shade
              calibration, and custom lash artistry.
            </p>
          </motion.div>

          <div className="inline-flex flex-wrap rounded-full bg-white/5 border border-white/10 p-1.5 gap-1">
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    isActive
                      ? "text-espresso font-semibold"
                      : "text-champagne/75 hover:text-silk"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceCategoryTab"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-rosegold"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-7"
          >
            {visiblePackages.map((pkg) => (
              <motion.div
                key={pkg.id}
                whileHover={{ y: -4 }}
                className={`relative rounded-[28px] p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 ${
                  pkg.featured
                    ? "bg-gradient-to-br from-plum/45 via-obsidian/90 to-espresso border border-rosegold/55 shadow-[0_24px_60px_-20px_rgba(197,147,122,0.28)]"
                    : "bg-white/[0.04] border border-white/12 hover:border-rosegold/40"
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      {pkg.featured && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rosegold/20 border border-rosegold/40 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-rosegold mb-3">
                          <Sparkles className="h-3 w-3" /> Signature Choice
                        </span>
                      )}
                      <h3 className="font-serif text-3xl text-silk">
                        {pkg.name}
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-serif text-3xl text-rosegold">
                        {pkg.price}
                      </p>
                      <p className="inline-flex items-center gap-1 text-[11px] text-champagne/65 mt-1">
                        <Clock className="h-3 w-3" /> {pkg.duration}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-champagne/75 leading-relaxed">
                    {pkg.tagline}
                  </p>

                  <ul className="space-y-3 pt-2 border-t border-white/10">
                    {pkg.includes.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-3 text-sm text-champagne/85"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rosegold/15 text-rosegold">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onSelectService(pkg.name)}
                  className={`btn-shimmer relative overflow-hidden mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full py-4 text-xs uppercase tracking-[0.22em] font-semibold transition-all cursor-pointer ${
                    pkg.featured
                      ? "bg-rosegold text-espresso hover:bg-champagne"
                      : "border border-rosegold/40 text-silk hover:bg-rosegold hover:text-espresso"
                  }`}
                >
                  <span>Inquire for Package</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
