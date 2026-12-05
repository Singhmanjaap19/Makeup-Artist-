"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS, STUDIO_INFO } from "@/data/studio";
import BrandLogo from "@/components/BrandLogo";

export default function AboutAtelier() {
  return (
    <section id="atelier" className="py-24 sm:py-32 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] shadow-[0_26px_60px_-20px_rgba(27,20,18,0.3)] border border-rosegold/25">
              <img
                src="/images/artist-atelier.jpg"
                alt="Komal Kaur luxury makeup brushes, serums, and bespoke palettes"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-espresso/30 via-transparent to-transparent" />
              <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full bg-espresso/70 border border-rosegold/45 px-2.5 py-1 backdrop-blur-md shadow-lg">
                <BrandLogo variant="dark" size="xs" />
                <span className="text-[9px] uppercase tracking-[0.22em] text-silk font-medium pr-1">
                  Komal Kaur
                </span>
              </div>
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 rounded-2xl bg-espresso text-silk px-6 py-4 shadow-xl border border-rosegold/30">
              <p className="text-[10px] uppercase tracking-[0.24em] text-rosegold">
                Private Studio
              </p>
              <p className="font-serif text-xl italic mt-0.5">
                {STUDIO_INFO.hours}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-bronze font-semibold">
              Philosophy & Craft
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso leading-[1.06]">
              Skin First, <span className="italic text-plum font-light">Always.</span>
            </h2>
            <p className="text-base text-cocoa leading-relaxed">
              Known for luminous bridal and event artistry across Alberta,
              British Columbia, and India,{" "}
              <span className="text-espresso font-medium">{STUDIO_INFO.artist}</span>{" "}
              treats makeup as luminous architecture—never a mask.
            </p>
            <p className="text-base text-cocoa leading-relaxed">
              Every kit is meticulously curated with breathable luxury skincare,
              custom-blended rose-gold pigments, and artisanal Japanese brushes so
              you feel effortless in person and radiant in every frame.
            </p>
          </motion.div>
        </div>

        {/* 4-Step Animated Process */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl border border-espresso/10 bg-white/65 p-7 backdrop-blur-sm transition-all duration-300 hover:border-rosegold/60 hover:bg-champagne/60 hover:shadow-[0_18px_40px_-20px_rgba(168,113,88,0.35)]"
            >
              <span className="font-serif text-4xl italic text-rosegold group-hover:text-plum transition-colors">
                {step.number}
              </span>
              <h3 className="font-serif text-2xl text-espresso mt-4 mb-2.5">
                {step.title}
              </h3>
              <p className="text-sm text-cocoa leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
