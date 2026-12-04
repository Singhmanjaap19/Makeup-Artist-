"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PressMarquee from "@/components/PressMarquee";
import PortfolioSection from "@/components/PortfolioSection";
import TransformationSlider from "@/components/TransformationSlider";
import AboutAtelier from "@/components/AboutAtelier";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsAndFooter from "@/components/TestimonialsAndFooter";
import BookingModal from "@/components/BookingModal";

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [presetService, setPresetService] = useState<string | undefined>(
    undefined
  );

  const openBooking = (service?: string) => {
    setPresetService(service);
    setBookingOpen(true);
  };

  return (
    <main className="min-h-screen bg-silk text-espresso">
      <Navbar onOpenBooking={openBooking} />
      <Hero onOpenBooking={openBooking} />
      <PressMarquee />
      <PortfolioSection onBookLook={openBooking} />
      <TransformationSlider />
      <AboutAtelier />
      <ServicesSection onSelectService={openBooking} />
      <TestimonialsAndFooter onOpenBooking={openBooking} />
      <BookingModal
        isOpen={bookingOpen}
        initialService={presetService}
        onClose={() => setBookingOpen(false)}
      />

      {/* Quick WhatsApp Enquiry Button */}
      <a
        href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
          `Hello ${STUDIO_INFO.artist}, I would like to enquire about makeup services.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp for Makeup Enquiry"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-espresso text-silk border border-rosegold/40 px-4 py-3 shadow-[0_14px_34px_-10px_rgba(27,20,18,0.5)] hover:bg-plum hover:-translate-y-0.5 transition-all duration-300"
      >
        <MessageCircle className="h-4 w-4 text-rosegold" />
        <span className="text-[11px] uppercase tracking-[0.18em] font-medium hidden sm:inline">
          WhatsApp Enquiry
        </span>
      </a>
    </main>
  );
}
