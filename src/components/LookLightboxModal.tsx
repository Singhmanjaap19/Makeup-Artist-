"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowUpRight, Sparkles } from "lucide-react";
import { PortfolioItem } from "@/data/studio";
import BrandLogo from "@/components/BrandLogo";

interface LookLightboxModalProps {
  selectedLook: PortfolioItem | null;
  onClose: () => void;
  onBookLook: (lookTitle: string) => void;
}

export default function LookLightboxModal({
  selectedLook,
  onClose,
  onBookLook,
}: LookLightboxModalProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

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
    <AnimatePresence>
      {selectedLook && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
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
              onClick={onClose}
              aria-label="Close look preview"
              className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-silk/90 backdrop-blur-md border border-espresso/15 flex items-center justify-center text-espresso hover:bg-champagne transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative md:col-span-6 bg-espresso max-h-[45vh] md:max-h-[85vh]">
              <img
                src={selectedLook.image}
                alt={selectedLook.title}
                className={`h-full w-full object-cover ${
                  selectedLook.imagePosition ?? "object-center"
                }`}
              />
              <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full bg-espresso/70 border border-rosegold/45 px-2.5 py-1 backdrop-blur-md shadow-lg">
                <BrandLogo variant="dark" size="xs" />
                <span className="text-[9px] uppercase tracking-[0.22em] text-silk font-medium pr-1">
                  Komal Kaur
                </span>
              </div>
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

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-espresso/10">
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
                      Location
                    </p>
                    <p className="text-sm font-medium text-espresso mt-0.5">
                      {selectedLook.location}
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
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
                  onClose();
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
  );
}
