"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, X, Check, ArrowUpRight, Sparkles } from "lucide-react";
import {
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from "@/data/studio";

interface PortfolioSectionProps {
  onBookLook: (lookTitle: string) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  "All",
  "Bridal Couture",
  "Editorial & Runway",
  "Red Carpet",
  "Soft Glam",
];

export default function PortfolioSection({ onBookLook }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");
  const [selectedLook, setSelectedLook] = useState<PortfolioItem | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const copySwatch = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section id="lookbook" className="py-24 sm:py-32 px-5 sm:px-8 relative">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="space-y-3"
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-bronze font-semibold">
              Curated Lookbook
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-espresso leading-[1.04]">
              Signature <span className="italic text-plum font-light">Transformations</span>
            </h2>
            <p className="max-w-lg text-sm sm:text-base text-cocoa">
              Explore editorial close-ups and bridal studies. Select any portrait
              to inspect its skin finish, bespoke pigment palette, and story.
            </p>
          </motion.div>

          {/* Animated Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    isActive
                      ? "text-silk"
                      : "text-cocoa hover:text-espresso border border-espresso/12 bg-white/50"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="lookbookFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-espresso -z-0"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lookbook Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedLook(item)}
                className="group relative cursor-pointer rounded-[26px] overflow-hidden bg-champagne border border-rosegold/20 shadow-[0_18px_40px_-24px_rgba(27,20,18,0.28)]"
              >
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/15 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Top floating category tag */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-full bg-silk/85 backdrop-blur-md px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] text-espresso font-medium">
                      {item.category}
                    </span>
                    <span className="h-9 w-9 rounded-full bg-espresso/75 backdrop-blur-md text-silk flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <Eye className="h-4 w-4 text-rosegold" />
                    </span>
                  </div>

                  {/* Bottom Details */}
                  <div className="absolute bottom-0 inset-x-0 p-6 text-silk space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-blush/90">
                        {item.client}
                      </p>
                      <div className="flex items-center gap-1">
                        {item.palette.map((hex) => (
                          <span
                            key={hex}
                            style={{ backgroundColor: hex }}
                            className="h-3 w-3 rounded-full border border-white/50"
                          />
                        ))}
                      </div>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-[1.7rem] leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-champagne/80 line-clamp-2 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-14 transition-all duration-500">
                      {item.notes}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lookbook Lightbox Modal */}
      <AnimatePresence>
        {selectedLook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLook(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selectedLook.title}
              className="relative w-full max-w-4xl rounded-[28px] bg-silk overflow-hidden shadow-2xl border border-rosegold/30 grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedLook(null)}
                aria-label="Close look preview"
                className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-silk/90 backdrop-blur-md border border-espresso/15 flex items-center justify-center text-espresso hover:bg-champagne transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="md:col-span-6 bg-espresso max-h-[45vh] md:max-h-[85vh]">
                <img
                  src={selectedLook.image}
                  alt={selectedLook.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="md:col-span-6 p-6 sm:p-9 flex flex-col justify-between overflow-y-auto space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-bronze font-semibold">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{selectedLook.category}</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl text-espresso leading-tight">
                    {selectedLook.title}
                  </h3>

                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-espresso/10">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-cocoa">
                        Commission
                      </p>
                      <p className="text-sm font-medium text-espresso mt-0.5">
                        {selectedLook.client}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-cocoa">
                        Skin Finish
                      </p>
                      <p className="text-sm font-medium text-espresso mt-0.5">
                        {selectedLook.skinFinish}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-cocoa leading-relaxed">
                    {selectedLook.notes}
                  </p>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-cocoa mb-2.5">
                      Custom Pigment Palette (Click to Copy Hex)
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {selectedLook.palette.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => copySwatch(hex)}
                          className="group flex items-center gap-2 rounded-full border border-espresso/15 bg-white/80 pl-1.5 pr-3 py-1.5 text-xs text-espresso hover:border-rosegold transition-colors cursor-pointer"
                        >
                          <span
                            style={{ backgroundColor: hex }}
                            className="h-5 w-5 rounded-full border border-espresso/15"
                          />
                          <span className="font-mono text-[11px]">
                            {copiedHex === hex ? "Copied" : hex}
                          </span>
                          {copiedHex === hex && (
                            <Check className="h-3 w-3 text-bronze" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const title = selectedLook.title;
                    setSelectedLook(null);
                    onBookLook(`Look Request: ${title}`);
                  }}
                  className="btn-shimmer relative overflow-hidden w-full inline-flex items-center justify-center gap-2 rounded-full bg-espresso py-4 text-xs uppercase tracking-[0.22em] text-silk font-medium hover:bg-plum transition-colors cursor-pointer"
                >
                  <span>Book This Aesthetic</span>
                  <ArrowUpRight className="h-4 w-4 text-rosegold" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
