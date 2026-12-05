"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, MapPin } from "lucide-react";
import {
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from "@/data/studio";
import BrandLogo from "@/components/BrandLogo";
import LookLightboxModal from "@/components/LookLightboxModal";

interface PortfolioSectionProps {
  onBookLook: (lookTitle: string) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  "All",
  "Indian Bridal",
  "Bridal Couture",
  "Hair & Styling",
  "Soft Glam",
];

export default function PortfolioSection({ onBookLook }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");
  const [selectedLook, setSelectedLook] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="lookbook" className="pt-14 pb-24 sm:pt-16 sm:pb-32 px-5 sm:px-8 relative">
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
                    className={`h-full w-full object-cover ${
                      item.imagePosition ?? "object-center"
                    } transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/15 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Top floating category tag & logo stamp */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-full bg-silk/85 backdrop-blur-md px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] text-espresso font-medium">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="h-9 w-9 rounded-full bg-espresso/75 backdrop-blur-md text-silk flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <Eye className="h-4 w-4 text-rosegold" />
                      </span>
                      <span className="pointer-events-none rounded-full shadow-md ring-1 ring-rosegold/45">
                        <BrandLogo variant="dark" size="xs" />
                      </span>
                    </div>
                  </div>

                  {/* Bottom Details */}
                  <div className="absolute bottom-0 inset-x-0 p-6 text-silk space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-plum/90 border border-rosegold/60 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-silk font-semibold shadow-md">
                        <MapPin className="h-3 w-3 text-rosegold shrink-0" />
                        <span>{item.location}</span>
                      </span>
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

      <LookLightboxModal
        selectedLook={selectedLook}
        onClose={() => setSelectedLook(null)}
        onBookLook={onBookLook}
      />
    </section>
  );
}
