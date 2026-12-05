"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { TESTIMONIALS, STUDIO_INFO } from "@/data/studio";
import BrandLogo from "@/components/BrandLogo";
import {
  InstagramIcon,
  TikTokIcon,
  PinterestIcon,
} from "@/components/SocialIcons";

interface TestimonialsAndFooterProps {
  onOpenBooking: (presetService?: string) => void;
}

export default function TestimonialsAndFooter({
  onOpenBooking,
}: TestimonialsAndFooterProps) {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[index];

  return (
    <>
      {/* Editorial Testimonials */}
      <section
        id="testimonials"
        className="py-24 sm:py-32 px-5 sm:px-8 bg-silk relative overflow-hidden"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[11px] uppercase tracking-[0.28em] text-bronze font-semibold">
              Client Notes
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-espresso">
              Words From <span className="italic text-plum font-light">Our Muses</span>
            </h2>
          </div>

          <div className="relative rounded-[32px] border border-rosegold/30 bg-champagne/55 p-8 sm:p-14 shadow-[0_24px_60px_-28px_rgba(27,20,18,0.2)]">
            <Quote className="h-10 w-10 text-rosegold/60 mb-6" />

            <div className="min-h-[170px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6 w-full"
                >
                  <p className="font-serif text-2xl sm:text-3xl text-espresso leading-snug italic">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-espresso/10">
                    <div>
                      <p className="font-medium text-espresso">{current.author}</p>
                      <p className="text-xs text-cocoa">{current.role}</p>
                    </div>
                    <span className="rounded-full bg-silk px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-plum border border-rosegold/30">
                      {current.look}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    aria-label={`View testimonial ${idx + 1}`}
                    onClick={() => setIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === index ? "w-8 bg-plum" : "w-2 bg-rosegold/45"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="h-10 w-10 rounded-full border border-espresso/15 bg-silk flex items-center justify-center text-espresso hover:border-rosegold hover:bg-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next testimonial"
                  className="h-10 w-10 rounded-full border border-espresso/15 bg-silk flex items-center justify-center text-espresso hover:border-rosegold hover:bg-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA & Luxury Footer */}
      <footer className="bg-obsidian text-champagne pt-20 pb-12 px-5 sm:px-8 border-t border-rosegold/20">
        <div className="mx-auto max-w-7xl space-y-16">
          {/* Concierge Banner */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
            className="rounded-[32px] bg-gradient-to-r from-plum/45 via-espresso to-obsidian border border-rosegold/35 p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="space-y-3 max-w-xl">
              <span className="text-[11px] uppercase tracking-[0.28em] text-rosegold">
                Private Appointments
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-silk leading-tight">
                Ready for Your <span className="italic text-rosegold font-light">Signature Glow?</span>
              </h2>
              <p className="text-sm sm:text-base text-champagne/75">
                Now accepting 2026–2027 bridal commissions, editorial campaigns,
                and private studio lessons in Alberta, British Columbia, and worldwide.
              </p>
            </div>
            <button
              onClick={() => onOpenBooking()}
              className="btn-shimmer relative overflow-hidden shrink-0 inline-flex items-center gap-3 rounded-full bg-rosegold px-8 py-4 text-xs uppercase tracking-[0.22em] text-espresso font-semibold hover:bg-champagne transition-colors cursor-pointer"
            >
              <span>Inquire Now</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>

          {/* Footer Columns */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <BrandLogo variant="light" size="md" />
                <p className="font-serif text-3xl tracking-[0.14em] uppercase text-silk">
                  {STUDIO_INFO.brand}
                </p>
              </div>
              <p className="text-sm text-champagne/65 max-w-sm leading-relaxed">
                {STUDIO_INFO.tagline}
              </p>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm text-champagne/75">
              <p className="text-[11px] uppercase tracking-[0.22em] text-rosegold mb-2">
                Studio Concierge
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-rosegold shrink-0" />
                {STUDIO_INFO.location}
              </p>
              <a
                href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 hover:text-rosegold transition-colors"
              >
                <Phone className="h-4 w-4 text-rosegold shrink-0" />
                {STUDIO_INFO.phone}
              </a>
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello ${STUDIO_INFO.artist}, I have a makeup enquiry.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-rosegold transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-rosegold shrink-0" />
                WhatsApp Enquiry ({STUDIO_INFO.phone})
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                  STUDIO_INFO.email
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-rosegold transition-colors"
              >
                <Mail className="h-4 w-4 text-rosegold shrink-0" />
                {STUDIO_INFO.email}
              </a>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-rosegold transition-colors"
              >
                <InstagramIcon className="h-4 w-4 text-rosegold shrink-0" />
                <span>{STUDIO_INFO.instagram}</span>
              </a>
              <a
                href={STUDIO_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-rosegold transition-colors"
              >
                <TikTokIcon className="h-4 w-4 text-rosegold shrink-0" />
                <span>TikTok ({STUDIO_INFO.tiktok})</span>
              </a>
              <a
                href={STUDIO_INFO.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-rosegold transition-colors"
              >
                <PinterestIcon className="h-4 w-4 text-rosegold shrink-0" />
                <span>Pinterest Lookbook</span>
              </a>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-[11px] uppercase tracking-[0.22em] text-rosegold mb-2">
                Navigation
              </p>
              <div className="flex flex-col gap-2 text-champagne/75">
                <a href="#lookbook" className="hover:text-rosegold transition-colors">
                  Editorial Lookbook
                </a>
                <a href="#transformation" className="hover:text-rosegold transition-colors">
                  Transformation Studio
                </a>
                <a href="#atelier" className="hover:text-rosegold transition-colors">
                  The Atelier & Process
                </a>
                <a href="#services" className="hover:text-rosegold transition-colors">
                  Bespoke Services
                </a>
                <a href="#locations" className="hover:text-rosegold transition-colors">
                  Service Locations
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-champagne/45">
            <p>© {new Date().getFullYear()} {STUDIO_INFO.brand}. All rights reserved.</p>
            <p>{STUDIO_INFO.hours}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
