"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Globe, ArrowUpRight, Sparkles } from "lucide-react";
import { SERVICE_LOCATIONS, ServiceLocation } from "@/data/studio";

interface LocationsSectionProps {
  onOpenBooking: (presetService?: string) => void;
}

export default function LocationsSection({
  onOpenBooking,
}: LocationsSectionProps) {
  const [locations, setLocations] = useState<ServiceLocation[]>(SERVICE_LOCATIONS);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setLocations((prev) => [...prev.slice(1), prev[0]]);
    }, 3200);
    return () => clearInterval(interval);
  }, [paused]);

  const bringToFront = (targetId: string) => {
    setLocations((prev) => {
      const idx = prev.findIndex((item) => item.id === targetId);
      if (idx <= 0) return prev;
      return [...prev.slice(idx), ...prev.slice(0, idx)];
    });
  };

  const featuredId = locations[0]?.id;

  return (
    <section
      id="locations"
      className="py-20 sm:py-24 px-5 sm:px-8 bg-champagne/45 border-b border-rosegold/20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="space-y-3"
          >
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-bronze font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-rosegold" />
              Service Locations
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso leading-[1.06]">
              Canada, India &amp;{" "}
              <span className="italic text-plum font-light">Worldwide</span>
            </h2>
          </motion.div>

          {/* Interactive Location Selector Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {SERVICE_LOCATIONS.map((loc) => {
              const isSpotlight = loc.id === featuredId;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => bringToFront(loc.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer border ${
                    isSpotlight
                      ? "bg-espresso text-silk border-rosegold shadow-md"
                      : "bg-silk/80 text-espresso/75 border-rosegold/30 hover:border-rosegold hover:text-espresso"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isSpotlight ? "bg-rosegold animate-pulse" : "bg-rosegold/45"
                    }`}
                  />
                  <span>{loc.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Reordering Location Cards */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {locations.map((loc, idx) => {
            const isWorldwide = loc.id === "worldwide";
            const isHighlighted = idx === 0;

            return (
              <motion.div
                key={loc.id}
                layout
                transition={{
                  layout: { type: "spring", stiffness: 190, damping: 24 },
                }}
                whileHover={{ y: -4 }}
                className={`group relative rounded-[26px] p-6 flex flex-col justify-between transition-colors duration-500 border ${
                  isHighlighted
                    ? "bg-gradient-to-br from-espresso via-plum/90 to-obsidian text-silk border-rosegold shadow-[0_24px_56px_-18px_rgba(94,43,53,0.48)]"
                    : "bg-silk/95 text-espresso border-rosegold/35 shadow-[0_14px_34px_-22px_rgba(27,20,18,0.2)] hover:border-rosegold/70 hover:bg-white"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl border transition-colors ${
                        isHighlighted
                          ? "bg-rosegold/20 border-rosegold/50 text-rosegold"
                          : "bg-plum/10 border-rosegold/35 text-bronze"
                      }`}
                    >
                      {isWorldwide ? (
                        <Globe className="h-4 w-4" />
                      ) : (
                        <MapPin className="h-4 w-4" />
                      )}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em] font-semibold ${
                        isHighlighted
                          ? "bg-rosegold text-espresso"
                          : "bg-champagne text-plum"
                      }`}
                    >
                      {isHighlighted && (
                        <span className="h-1.5 w-1.5 rounded-full bg-espresso animate-pulse" />
                      )}
                      {isHighlighted ? "Spotlight" : loc.badge}
                    </span>
                  </div>

                  <div>
                    <p
                      className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${
                        isHighlighted ? "text-rosegold" : "text-bronze"
                      }`}
                    >
                      {loc.region}
                    </p>
                    <h3
                      className={`font-serif text-2xl mt-1 ${
                        isHighlighted ? "text-silk" : "text-espresso"
                      }`}
                    >
                      {loc.name}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed mt-2 ${
                        isHighlighted ? "text-champagne/85" : "text-cocoa"
                      }`}
                    >
                      {loc.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking(`Bridal & Event Inquiry (${loc.name})`)
                  }
                  className={`mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer ${
                    isHighlighted
                      ? "text-rosegold hover:text-silk"
                      : "text-espresso group-hover:text-plum"
                  }`}
                >
                  <span>Check Availability</span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isHighlighted ? "text-silk" : "text-rosegold"
                    }`}
                  />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
