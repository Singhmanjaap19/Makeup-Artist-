"use client";

import { PRESS_MARQUEE } from "@/data/studio";

export default function PressMarquee() {
  const items = [...PRESS_MARQUEE, ...PRESS_MARQUEE];

  return (
    <section
      aria-label="Featured Publications and Collaborations"
      className="bg-espresso text-champagne py-4 border-y border-rosegold/20 overflow-hidden"
    >
      <div className="animate-marquee flex items-center gap-10">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span className="font-serif text-sm sm:text-base tracking-[0.32em] uppercase text-champagne/90">
              {item}
            </span>
            <span className="text-rosegold text-xs">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
