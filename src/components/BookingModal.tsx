"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  Sparkles,
  Calendar,
  MapPin,
  Loader2,
  Mail,
  MessageCircle,
  AlertCircle,
} from "lucide-react";
import { STUDIO_INFO, SERVICE_PACKAGES } from "@/data/studio";

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

interface BookingResult {
  referenceId: string;
  deliveryMode: "resend" | "smtp" | "saved_local";
  whatsappUrl: string;
  gmailUrl: string;
  mailtoUrl: string;
}

export default function BookingModal({
  isOpen,
  initialService,
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(
    initialService || SERVICE_PACKAGES[0].name
  );
  const [date, setDate] = useState("");
  const [locationType, setLocationType] = useState<"Studio" | "On-Location">(
    "Studio"
  );
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          service,
          date,
          locationType,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not send reservation request.");
        setSubmitting(false);
        return;
      }

      setResult({
        referenceId: data.referenceId,
        deliveryMode: data.deliveryMode,
        whatsappUrl: data.whatsappUrl,
        gmailUrl: data.gmailUrl,
        mailtoUrl: data.mailtoUrl,
      });
    } catch {
      setErrorMsg("Network error while sending request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setResult(null);
    setErrorMsg(null);
    setName("");
    setEmail("");
    setPhone("");
    setDate("");
    setNotes("");
    onClose();
  };

  const hasCustomPreset =
    initialService &&
    !SERVICE_PACKAGES.some((pkg) => pkg.name === initialService) &&
    initialService !== "Custom Editorial / Destination Inquiry";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/70 backdrop-blur-md"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Reserve Your Appointment"
            className="relative w-full max-w-xl rounded-3xl bg-silk border border-rosegold/30 p-6 sm:p-9 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
          >
            <button
              onClick={resetAndClose}
              aria-label="Close booking dialog"
              className="absolute top-5 right-5 h-9 w-9 rounded-full border border-espresso/15 flex items-center justify-center text-espresso/70 hover:text-espresso hover:bg-champagne transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {!result ? (
              <>
                <div className="space-y-2 pr-8">
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-bronze font-semibold">
                    <Sparkles className="h-3 w-3" /> Private Concierge
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-espresso">
                    Reserve Your Appointment
                  </h3>
                  <p className="text-sm text-cocoa">
                    Send your event details directly to Komal Kaur. Queries are
                    directed to{" "}
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                        STUDIO_INFO.email
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-espresso font-medium underline decoration-rosegold/60 underline-offset-2 hover:text-plum"
                    >
                      {STUDIO_INFO.email}
                    </a>{" "}
                    &amp;{" "}
                    <a
                      href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-espresso font-medium underline decoration-rosegold/60 underline-offset-2 hover:text-plum"
                    >
                      {STUDIO_INFO.phone}
                    </a>
                    .
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {errorMsg && (
                    <div className="flex items-center gap-2.5 rounded-xl border border-plum/30 bg-plum/10 px-4 py-3 text-xs text-plum">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-cocoa mb-1.5">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Camille Laurent"
                        className="w-full rounded-xl border border-espresso/15 bg-white/80 px-4 py-3 text-sm text-espresso placeholder:text-cocoa/45 focus:border-rosegold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-cocoa mb-1.5">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="camille@domain.com"
                        className="w-full rounded-xl border border-espresso/15 bg-white/80 px-4 py-3 text-sm text-espresso placeholder:text-cocoa/45 focus:border-rosegold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-cocoa mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (437) 313-1400"
                        className="w-full rounded-xl border border-espresso/15 bg-white/80 px-4 py-3 text-sm text-espresso placeholder:text-cocoa/45 focus:border-rosegold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-cocoa mb-1.5">
                        Service or Aesthetic
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-espresso/15 bg-white/80 px-4 py-3 text-sm text-espresso focus:border-rosegold focus:outline-none"
                      >
                        {hasCustomPreset && (
                          <option value={initialService}>{initialService}</option>
                        )}
                        {SERVICE_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.name}>
                            {pkg.name} ({pkg.price})
                          </option>
                        ))}
                        <option value="Custom Editorial / Destination Inquiry">
                          Custom Editorial / Destination Inquiry
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-cocoa mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        required
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-espresso/15 bg-white/80 px-4 py-3 text-sm text-espresso focus:border-rosegold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-cocoa mb-1.5">
                        Setting
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {(["Studio", "On-Location"] as const).map((loc) => (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => setLocationType(loc)}
                            className={`whitespace-nowrap rounded-xl py-3 px-3 text-xs font-medium border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              locationType === loc
                                ? "bg-espresso text-silk border-espresso"
                                : "bg-white/70 text-cocoa border-espresso/15 hover:border-rosegold"
                            }`}
                          >
                            <MapPin className="h-3 w-3 shrink-0" />
                            {loc}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-cocoa mb-1.5">
                      Skin Notes & Vision
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your dress, lighting, skin sensitivities, or desired finish..."
                      className="w-full rounded-xl border border-espresso/15 bg-white/80 px-4 py-3 text-sm text-espresso placeholder:text-cocoa/45 focus:border-rosegold focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-shimmer relative overflow-hidden w-full rounded-full bg-espresso py-4 text-xs uppercase tracking-[0.22em] text-silk font-medium hover:bg-plum disabled:opacity-65 transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-rosegold" />
                        <span>Sending to Studio...</span>
                      </>
                    ) : (
                      <span>Send Request to Makeup Artist</span>
                    )}
                  </button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-6 text-center space-y-5"
              >
                <div className="mx-auto h-14 w-14 rounded-full bg-rosegold/20 flex items-center justify-center text-plum">
                  <CheckCircle2 className="h-7 w-7" />
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-bronze font-semibold">
                    Reference {result.referenceId}
                  </p>
                  <h3 className="font-serif text-3xl text-espresso">
                    {result.deliveryMode === "saved_local"
                      ? "Inquiry Saved — Ready to Send"
                      : "Message Sent to Makeup Artist"}
                  </h3>
                  <p className="text-sm text-cocoa max-w-md mx-auto">
                    Thank you,{" "}
                    <span className="text-espresso font-medium">{name}</span>.
                    Your inquiry for{" "}
                    <span className="text-espresso font-medium">{service}</span>{" "}
                    ({locationType}) on{" "}
                    <span className="inline-flex items-center gap-1 text-espresso font-medium">
                      <Calendar className="h-3.5 w-3.5 text-bronze" />
                      {date}
                    </span>{" "}
                    {result.deliveryMode === "saved_local"
                      ? `has been saved. Send your query details directly via WhatsApp (${STUDIO_INFO.phone}) or Email (${STUDIO_INFO.email}) below:`
                      : `has been emailed directly to ${STUDIO_INFO.email}.`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={result.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-3 text-xs uppercase tracking-[0.16em] text-silk hover:bg-plum transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-rosegold" />
                    <span>WhatsApp ({STUDIO_INFO.phone})</span>
                  </a>
                  <a
                    href={result.gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-white/80 px-5 py-3 text-xs uppercase tracking-[0.16em] text-espresso hover:bg-champagne transition-colors"
                  >
                    <Mail className="h-4 w-4 text-bronze" />
                    <span>Gmail ({STUDIO_INFO.email})</span>
                  </a>
                  <a
                    href={result.mailtoUrl}
                    className="inline-flex items-center gap-2 rounded-full border border-espresso/15 px-4 py-3 text-xs uppercase tracking-[0.16em] text-cocoa hover:text-espresso hover:bg-champagne transition-colors"
                  >
                    <span>Email App</span>
                  </a>
                </div>

                <button
                  onClick={resetAndClose}
                  className="text-xs uppercase tracking-[0.2em] text-cocoa hover:text-espresso underline underline-offset-4 cursor-pointer pt-2"
                >
                  Return to Atelier
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
