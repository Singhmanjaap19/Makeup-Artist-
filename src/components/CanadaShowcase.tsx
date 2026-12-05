"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_ITEMS, PortfolioItem } from "@/data/studio";
import BrandLogo from "@/components/BrandLogo";
import LookLightboxModal from "@/components/LookLightboxModal";

interface CanadaShowcaseProps {
  onBookLook: (lookTitle: string) => void;
}

export default function CanadaShowcase({ onBookLook }: CanadaShowcaseProps) {
  const canadianSlides = PORTFOLIO_ITEMS.filter((item) =>
    item.location.includes("Canada")
  );
  const [visibleCount, setVisibleCount] = useState(3);
  const [slideIndex, setSlideIndex] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);
  const [selectedLook, setSelectedLook] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const maxSlide = Math.max(0, canadianSlides.length - visibleCount);

  useEffect(() => {
    setSlideIndex((prev) => Math.min(prev, maxSlide));
  }, [maxSlide]);

  useEffect(() => {
    if (sliderPaused || maxSlide === 0) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev >= maxSlide ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [sliderPaused, maxSlide]);

  const prevSlide = () =>
    setSlideIndex((prev) => (prev <= 0 ? maxSlide : prev - 1));
  const nextSlide = () =>
    setSlideIndex((prev) => (prev >= maxSlide ? 0 : prev + 1));

  return (
    <section
      id="canada-showcase"
      className="pt-20 pb-6 sm:pt-24 sm:pb-10 px-5 sm:px-8 relative"
    >
      <div className="mx-auto max-w-7xl">
        <div
          onMouseEnter={() => setSliderPaused(true)}
          onMouseLeave={() => setSliderPaused(false)}
          className="rounded-[30px] border border-rosegold/30 bg-champagne/45 p-5 sm:p-7 shadow-[0_18px_46px_-26px_rgba(27,20,18,0.22)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-plum px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] text-silk font-semibold shadow-xs whitespace-nowrap shrink-0">
                <MapPin className="h-3 w-3 text-rosegold shrink-0" />
                <span>Canada Showcase</span>
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-espresso">
                Alberta &amp; British Columbia{" "}
                <span className="italic text-plum font-light">Moments</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Canadian look"
                className="h-9 w-9 rounded-full border border-rosegold/40 bg-silk flex items-center justify-center text-espresso hover:bg-espresso hover:text-silk transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next Canadian look"
                className="h-9 w-9 rounded-full border border-rosegold/40 bg-silk flex items-center justify-center text-espresso hover:bg-espresso hover:text-silk transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <motion.div
              animate={{ x: `-${slideIndex * (100 / visibleCount)}%` }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="flex"
            >
              {canadianSlides.map((slide) => (
                <div
                  key={`slide-${slide.id}`}
                  style={{ flex: `0 0 ${100 / visibleCount}%` }}
                  className="px-2"
                >
                  <div
                    onClick={() => setSelectedLook(slide)}
                    className="group relative cursor-pointer overflow-hidden rounded-[22px] aspect-[3/4] bg-espresso border border-rosegold/25 shadow-md"
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className={`h-full w-full object-cover ${
                        slide.imagePosition ?? "object-center"
                      } transition-transform duration-700 group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/15 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-plum/90 border border-rosegold/60 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-silk font-semibold shadow-md">
                        <MapPin className="h-3 w-3 text-rosegold shrink-0" />
                        <span>{slide.location}</span>
                      </span>
                      <span className="pointer-events-none rounded-full shadow-md ring-1 ring-rosegold/45">
                        <BrandLogo variant="dark" size="xs" />
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-silk">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-rosegold font-medium">
                        {slide.category}
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl leading-snug mt-0.5">
                        {slide.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Slider Progress Dots */}
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {Array.from({ length: maxSlide + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show Canadian slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === slideIndex ? "w-6 bg-plum" : "w-1.5 bg-rosegold/45"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <LookLightboxModal
        selectedLook={selectedLook}
        onClose={() => setSelectedLook(null)}
        onBookLook={onBookLook}
      />
    </section>
  );
}
