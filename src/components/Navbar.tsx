"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, Calendar, MessageCircle, Mail } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { STUDIO_INFO } from "@/data/studio";

interface NavbarProps {
  onOpenBooking: (presetService?: string) => void;
}

const NAV_LINKS = [
  { label: "Lookbook", href: "#lookbook" },
  { label: "Transformation", href: "#transformation" },
  { label: "The Atelier", href: "#atelier" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 180;
      let current = "";
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el instanceof HTMLElement && el.offsetTop <= scrollPos) {
          current = link.href;
        }
      }
      setActiveHash(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-plum via-rosegold to-bronze origin-left z-50"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? "py-2.5 px-4 sm:px-8" : "py-4 px-4 sm:px-8"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl rounded-full transition-all duration-500 flex items-center justify-between gap-4 px-4 sm:px-5 ring-1 ring-white/60 ${
            scrolled
              ? "py-2 bg-silk/95 backdrop-blur-xl border border-rosegold/40 shadow-[0_16px_42px_-16px_rgba(27,20,18,0.22)]"
              : "py-2.5 bg-silk/80 backdrop-blur-xl border border-rosegold/30 shadow-[0_10px_30px_-16px_rgba(27,20,18,0.14)]"
          }`}
        >
          {/* Bespoke Single-K Logo & Wordmark */}
          <a
            href="#"
            className="group flex items-center gap-3 focus:outline-none shrink-0"
          >
            <BrandLogo
              variant="dark"
              size="md"
              className="transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3 shadow-sm rounded-full"
            />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl xl:text-2xl tracking-[0.14em] font-medium text-espresso uppercase whitespace-nowrap">
                {STUDIO_INFO.brand}
              </span>
              <span className="text-[9px] tracking-[0.28em] text-bronze uppercase hidden sm:block mt-1 whitespace-nowrap">
                Bridal &amp; Editorial Artistry
              </span>
            </div>
          </a>

          {/* Primary Navigation — Champagne Pill Track */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-champagne/60 border border-rosegold/25 p-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-3.5 xl:px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-plum font-semibold"
                      : "text-espresso/75 hover:text-espresso"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbarActivePill"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-silk border border-rosegold/35 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Direct Connect & Primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden xl:inline-flex items-center gap-1 rounded-full border border-rosegold/30 bg-champagne/55 p-1">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                  STUDIO_INFO.email
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Email ${STUDIO_INFO.email}`}
                title={`Email ${STUDIO_INFO.email}`}
                className="flex h-8 w-8 items-center justify-center rounded-full text-espresso/80 hover:bg-silk hover:text-plum transition-all duration-200"
              >
                <Mail className="h-3.5 w-3.5" />
              </a>

              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello ${STUDIO_INFO.artist}, I would like to enquire about a booking.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Quick WhatsApp Enquiry"
                title={`WhatsApp ${STUDIO_INFO.phone}`}
                className="flex h-8 w-8 items-center justify-center rounded-full text-espresso/80 hover:bg-silk hover:text-plum transition-all duration-200"
              >
                <MessageCircle className="h-3.5 w-3.5" />
              </a>
            </div>

            <button
              onClick={() => onOpenBooking()}
              className="btn-shimmer relative overflow-hidden hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-espresso via-plum/95 to-espresso px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-silk font-medium border border-rosegold/40 whitespace-nowrap shadow-[0_10px_24px_-10px_rgba(94,43,53,0.45)] hover:shadow-[0_14px_28px_-10px_rgba(94,43,53,0.6)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5 text-rosegold" />
              <span>Reserve Date</span>
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-rosegold/30 bg-champagne/70 text-espresso backdrop-blur-md cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-espresso/95 backdrop-blur-xl text-silk flex flex-col justify-between p-7"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BrandLogo variant="light" size="sm" />
                <div className="flex flex-col leading-none">
                  <span className="font-serif text-xl tracking-[0.14em] uppercase">
                    {STUDIO_INFO.brand}
                  </span>
                  <span className="text-[9px] tracking-[0.26em] text-rosegold uppercase mt-1">
                    Bridal &amp; Editorial Artistry
                  </span>
                </div>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="h-10 w-10 rounded-full border border-silk/20 flex items-center justify-center text-silk cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-5 my-auto">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.4 }}
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-4xl sm:text-5xl font-light text-silk/90 hover:text-rosegold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="space-y-4 border-t border-silk/15 pt-6">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full rounded-full bg-rosegold py-4 text-xs uppercase tracking-[0.22em] text-espresso font-semibold cursor-pointer"
              >
                Book Private Consultation
              </button>
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-silk/65">
                <a
                  href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, "")}`}
                  className="hover:text-rosegold transition-colors"
                >
                  {STUDIO_INFO.phone}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    STUDIO_INFO.email
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-rosegold transition-colors"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
              <p className="text-center text-[10px] tracking-[0.2em] text-silk/45 uppercase">
                {STUDIO_INFO.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
