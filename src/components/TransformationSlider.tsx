"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { MoveHorizontal, Sun, Moon } from "lucide-react";

export default function TransformationSlider() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, pct)));
  };

  return (
    <section
      id="transformation"
      className="py-20 sm:py-28 px-5 sm:px-8 bg-champagne/65 border-y border-rosegold/20"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Editorial Explanation */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="lg:col-span-5 space-y-6"
        >
          <span className="text-[11px] uppercase tracking-[0.28em] text-bronze font-semibold">
            Interactive Studio
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-espresso leading-[1.06]">
            Daylight Radiance <br />
            <span className="italic text-plum font-light">to Evening Sculpt</span>
          </h2>
          <p className="text-sm sm:text-base text-cocoa leading-relaxed">
            Drag the rose-gold veil across the canvas to compare two signature
            finishes: our translucent <strong className="text-espresso font-medium">Alabaster Soft Glam</strong>{" "}
            for sunlit ceremonies versus our sculpted <strong className="text-espresso font-medium">Velvet Espresso Gala</strong>{" "}
            for dramatic candlelit evenings.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <button
              type="button"
              onClick={() => setPosition(82)}
              className="text-left rounded-2xl border border-rosegold/30 bg-silk/85 p-4 hover:border-rosegold transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-bronze mb-1">
                <Sun className="h-4 w-4" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
                  Daylight Look
                </span>
              </div>
              <p className="font-serif text-lg text-espresso">
                Lit-From-Within Dew
              </p>
            </button>

            <button
              type="button"
              onClick={() => setPosition(18)}
              className="text-left rounded-2xl border border-espresso/15 bg-espresso text-silk p-4 hover:bg-plum transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 text-rosegold mb-1">
                <Moon className="h-4 w-4" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
                  Evening Look
                </span>
              </div>
              <p className="font-serif text-lg text-silk">
                Smoky Espresso Sculpt
              </p>
            </button>
          </div>
        </motion.div>

        {/* Interactive Comparison Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex justify-center"
        >
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 1) updateFromClientX(e.clientX);
            }}
            className="relative w-full max-w-[520px] aspect-[3/4] rounded-[28px] overflow-hidden select-none touch-none cursor-ew-resize shadow-[0_30px_70px_-20px_rgba(27,20,18,0.35)] border border-rosegold/30"
          >
            {/* Base Layer: Evening Red Carpet Glam */}
            <img
              src="/images/red-carpet-glam.jpg"
              alt="Evening Red Carpet Glam Makeup"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Top Clipped Layer: Daylight Soft Glam */}
            <div
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              className="absolute inset-0"
            >
              <img
                src="/images/soft-glam-skin.jpg"
                alt="Daylight Soft Glam Makeup"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Corner Labels */}
            <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-silk/85 backdrop-blur-md px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-espresso font-semibold">
              Soft Glam
            </span>
            <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-espresso/85 backdrop-blur-md px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-silk font-semibold">
              Evening Sculpt
            </span>

            {/* Vertical Divider & Handle */}
            <div
              style={{ left: `${position}%` }}
              className="pointer-events-none absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-gradient-to-b from-silk via-rosegold to-silk shadow-[0_0_16px_rgba(197,147,122,0.9)]"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-silk border-2 border-rosegold shadow-xl flex items-center justify-center text-espresso">
                <MoveHorizontal className="h-4 w-4 text-bronze" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
