"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

function AnimatedYears({
  from = 1,
  to = 6,
  suffix = "+",
}: {
  from?: number;
  to?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(from, to, {
      duration: 1.4,
      delay: 0.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, from, to]);

  return (
    <span ref={ref} className="tabular-nums font-semibold text-plum">
      {count}
      {suffix}
    </span>
  );
}

export default function ExperienceBanner() {
  return (
    <section
      aria-label="Experience and International Reach"
      className="relative z-20 px-4 sm:px-8 -mt-2 sm:-mt-3 pb-10 sm:pb-14 flex justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex flex-col sm:flex-row items-center justify-center gap-x-4 gap-y-1.5 rounded-2xl sm:rounded-full border border-rosegold/35 bg-champagne/80 px-4 sm:px-6 py-2 backdrop-blur-sm shadow-[0_8px_24px_-16px_rgba(27,20,18,0.18)]"
      >
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-espresso/90 font-medium whitespace-nowrap">
          <Sparkles className="h-3.5 w-3.5 text-bronze shrink-0" />
          <span>
            <AnimatedYears from={1} to={6} suffix="+" /> Years of Experience
          </span>
        </span>

        <span
          className="hidden sm:inline text-rosegold text-xs select-none"
          aria-hidden="true"
        >
          ·
        </span>

        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-espresso/90 font-medium whitespace-nowrap">
          <Heart className="h-3.5 w-3.5 text-plum fill-rosegold/40 shrink-0" />
          <span>India &amp; Canada Beauty Expertise</span>
        </span>
      </motion.div>
    </section>
  );
}
