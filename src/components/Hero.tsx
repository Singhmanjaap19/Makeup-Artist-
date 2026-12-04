"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles, Calendar } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";

interface HeroProps {
  onOpenBooking: (presetService?: string) => void;
}

const HEADLINE_LINES = [
  "Artistry That",
  "Honors Your",
  "Natural Light.",
];

const HERO_SWATCHES = [
  { name: "Champagne Silk", hex: "#EBD5C5" },
  { name: "Rose Bronze", hex: "#C5937A" },
  { name: "Terracotta Veil", hex: "#A35E4E" },
  { name: "Velvet Plum", hex: "#5E2B35" },
];

export default function Hero({ onOpenBooking }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden flex items-center"
    >
      {/* Subtle luxury radial atmosphere */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-[540px] w-[540px] rounded-full bg-rosegold/18 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-plum/8 blur-[110px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-rosegold/35 bg-champagne/80 px-4 py-1.5 backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-bronze" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-espresso/90 font-medium">
                {STUDIO_INFO.location}
              </span>
            </motion.div>

            <h1 className="font-serif text-5xl sm:text-7xl xl:text-[5.25rem] font-normal leading-[0.98] tracking-[-0.02em] text-espresso">
              {HEADLINE_LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "108%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.12 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${
                      i === 2 ? "italic text-plum font-light" : ""
                    }`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48 }}
              className="max-w-xl text-base sm:text-lg text-cocoa leading-relaxed"
            >
              Bespoke bridal couture, red carpet sculpting, and editorial beauty
              crafted by <span className="text-espresso font-medium">{STUDIO_INFO.artist}</span>.
              Weightless glass-skin preparation paired with timeless rose-bronze
              dimension built to photograph effortlessly in any light.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => onOpenBooking("The Bespoke Bridal Couture")}
                className="btn-shimmer relative overflow-hidden inline-flex items-center gap-3 rounded-full bg-espresso px-7 py-4 text-xs uppercase tracking-[0.22em] text-silk font-medium transition-all duration-300 hover:bg-plum hover:-translate-y-0.5 shadow-[0_14px_30px_-10px_rgba(27,20,18,0.4)] cursor-pointer"
              >
                <span>Book Consultation</span>
                <ArrowUpRight className="h-4 w-4 text-rosegold" />
              </button>

              <a
                href="#lookbook"
                className="inline-flex items-center gap-2.5 rounded-full border border-espresso/20 bg-silk/60 px-7 py-4 text-xs uppercase tracking-[0.22em] text-espresso transition-all duration-300 hover:border-rosegold hover:bg-champagne/80"
              >
                <span>Explore Lookbook</span>
              </a>
            </motion.div>

            {/* Editorial Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.78 }}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-espresso/10 max-w-xl"
            >
              {STUDIO_INFO.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl sm:text-4xl font-medium text-espresso">
                    {stat.value}
                  </p>
                  <p className="text-[11px] sm:text-xs text-cocoa tracking-wide mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Portrait Showcase Column */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[440px]"
            >
              {/* Decorative double frame */}
              <div className="absolute -inset-3 sm:-inset-4 rounded-t-[220px] rounded-b-[28px] border border-rosegold/35 pointer-events-none" />

              <motion.div
                style={{ y: imageY }}
                className="relative overflow-hidden rounded-t-[210px] rounded-b-[24px] aspect-[3/4] bg-espresso shadow-[0_30px_70px_-20px_rgba(27,20,18,0.38)]"
              >
                <motion.img
                  src="/images/hero-editorial.jpg"
                  alt="Editorial rose-champagne luxury makeup look by Aria Vance"
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1.02 }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent" />

                {/* Bottom palette caption inside portrait */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-silk">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-blush">
                      Signature Look 01
                    </p>
                    <p className="font-serif text-xl italic">
                      Luminous Rose Champagne
                    </p>
                  </div>
                  <div className="flex items-center -space-x-1.5">
                    {HERO_SWATCHES.map((swatch) => (
                      <span
                        key={swatch.name}
                        title={swatch.name}
                        style={{ backgroundColor: swatch.hex }}
                        className="h-5 w-5 rounded-full border border-silk/70 shadow-sm"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Floating availability badge */}
              <motion.div
                style={{ y: badgeY }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.75 }}
                className="hidden sm:flex absolute -left-10 top-14 items-center gap-3 rounded-2xl border border-rosegold/30 bg-silk/90 px-4 py-3 backdrop-blur-xl shadow-xl"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-plum/10 text-plum">
                  <Calendar className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-cocoa">
                    2026 / 2027 Season
                  </p>
                  <p className="text-xs font-semibold text-espresso">
                    Bridal Bookings Open
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
