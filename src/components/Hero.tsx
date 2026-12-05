"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, MapPin, Calendar } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import BrandLogo from "@/components/BrandLogo";

const HERO_LOCATIONS = [
  "Alberta",
  "British Columbia",
  "India",
  "Available Worldwide",
];

interface HeroProps {
  onOpenBooking: (presetService?: string) => void;
}

const HEADLINE_LINES = [
  "Enhancing Your",
  "Natural",
  "Beauty.",
];

const HERO_SWATCHES = [
  { name: "Champagne Silk", hex: "#EBD5C5" },
  { name: "Rose Bronze", hex: "#C5937A" },
  { name: "Terracotta Veil", hex: "#A35E4E" },
  { name: "Velvet Plum", hex: "#5E2B35" },
];

export default function Hero({ onOpenBooking }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [activeLocIdx, setActiveLocIdx] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLocIdx((prev) => (prev + 1) % HERO_LOCATIONS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={containerRef}
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden flex items-center"
    >
      {/* Subtle luxury radial atmosphere */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-[540px] w-[540px] rounded-full bg-rosegold/18 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-plum/8 blur-[110px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7 relative z-10">
            <motion.a
              href="#locations"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-rosegold/40 bg-champagne/85 px-2.5 py-1.5 backdrop-blur-sm shadow-[0_8px_24px_-16px_rgba(27,20,18,0.18)]"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-plum/10 text-plum shrink-0">
                <MapPin className="h-3.5 w-3.5 text-bronze" />
              </span>
              {HERO_LOCATIONS.map((loc, idx) => {
                const isActive = idx === activeLocIdx;
                return (
                  <span
                    key={loc}
                    className={`relative rounded-full px-2.5 py-1 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-medium transition-colors duration-300 whitespace-nowrap ${
                      isActive ? "text-silk" : "text-espresso/75"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="heroActiveLocation"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-espresso shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{loc}</span>
                  </span>
                );
              })}
            </motion.a>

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

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48 }}
              className="max-w-xl space-y-3.5 text-base sm:text-lg text-cocoa leading-relaxed"
            >
              <p className="text-espresso/90 font-medium">
                Beautiful makeup, elegant bridal looks, and stunning hairstyles
                for every special occasion.
              </p>
              <p className="text-sm sm:text-base text-cocoa leading-relaxed">
                At{" "}
                <span className="text-espresso font-medium">
                  Glam &amp; Go by Komal Kaur
                </span>
                , we focus on enhancing your natural beauty with flawless
                makeup, glowing skin, and timeless styles. Our goal is to make
                you feel confident, beautiful, and special on your big day.
              </p>
            </motion.div>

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
          </div>

          {/* Right Portrait Showcase Column */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[560px]"
            >
              {/* Decorative double frame */}
              <div className="absolute -inset-3 sm:-inset-4 rounded-[36px] border border-rosegold/35 pointer-events-none" />

              <motion.div
                style={{ y: imageY }}
                className="relative overflow-hidden rounded-[28px] aspect-[10/9] bg-espresso shadow-[0_30px_70px_-20px_rgba(27,20,18,0.38)]"
              >
                <motion.img
                  src="/images/komal-artistry-session.jpg"
                  alt="Komal Kaur applying flawless bridal and event makeup in studio"
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />

                {/* Studio Logo Watermark */}
                <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full bg-espresso/65 border border-rosegold/45 px-2.5 py-1.5 backdrop-blur-md shadow-lg">
                  <BrandLogo variant="dark" size="xs" />
                  <span className="text-[9px] uppercase tracking-[0.22em] text-silk/95 font-medium pr-1">
                    Komal Kaur
                  </span>
                </div>

                {/* Bottom palette caption inside portrait */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-silk">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-blush">
                      Glam &amp; Go by Komal Kaur
                    </p>
                    <p className="font-serif text-xl italic">
                      Flawless Makeup &amp; Timeless Styles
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
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.75 }}
                className="hidden sm:flex absolute -top-6 right-5 items-center gap-3 rounded-2xl border border-rosegold/30 bg-silk/95 px-4 py-3 backdrop-blur-xl shadow-xl"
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
