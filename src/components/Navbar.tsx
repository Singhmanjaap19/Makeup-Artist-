"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";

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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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
          scrolled
            ? "py-3 px-4 sm:px-8"
            : "py-5 px-4 sm:px-8"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl rounded-full transition-all duration-500 flex items-center justify-between px-5 sm:px-7 ${
            scrolled
              ? "py-3 bg-silk/85 backdrop-blur-xl border border-rosegold/25 shadow-[0_12px_40px_-15px_rgba(27,20,18,0.16)]"
              : "py-2.5 bg-transparent border border-transparent"
          }`}
        >
          <a
            href="#"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-espresso text-silk transition-transform duration-500 group-hover:rotate-45">
              <Sparkles className="h-3.5 w-3.5 text-rosegold" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.14em] font-medium text-espresso uppercase">
                Atelier Vance
              </span>
              <span className="text-[9px] tracking-[0.3em] text-cocoa uppercase hidden sm:block mt-0.5">
                Aria Vance · Makeup Artistry
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-xs uppercase tracking-[0.2em] text-espresso/80 hover:text-espresso transition-colors py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-rosegold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenBooking()}
              className="btn-shimmer relative overflow-hidden hidden sm:inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-silk transition-all duration-300 hover:bg-plum hover:shadow-lg cursor-pointer"
            >
              <span>Reserve Date</span>
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-espresso/15 bg-silk/70 text-espresso backdrop-blur-md cursor-pointer"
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
              <span className="font-serif text-2xl tracking-[0.16em] uppercase">
                Atelier Vance
              </span>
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
              <p className="text-center text-xs tracking-[0.18em] text-silk/50 uppercase">
                SoHo, New York · Destination Worldwide
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
