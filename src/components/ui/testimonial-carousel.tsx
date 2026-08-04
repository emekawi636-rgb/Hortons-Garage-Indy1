"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";
import { StarRating } from "./star-rating";

export function TestimonialCarousel({ limit = testimonials.length }: { limit?: number }) {
  const items = testimonials.slice(0, limit);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i + d + items.length) % items.length);
    },
    [items.length]
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [go, paused]);

  return (
    <div
      className="relative mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute -left-3 -top-3 z-10 grid h-12 w-12 place-items-center rounded-2xl border border-cyan-300/30 bg-[#0a1526] text-cyan-300 shadow-[0_0_24px_rgba(0,229,255,0.2)] md:-left-6">
        <Quote size={20} />
      </div>

      <div className="relative min-h-[340px] overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.025] backdrop-blur md:min-h-[300px]">
        <div className="tick-line absolute inset-x-0 top-0 h-14 opacity-60" />
        <AnimatePresence mode="wait" custom={dir}>
          <motion.figure
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60, filter: "blur(6px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: dir * -60, filter: "blur(6px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col justify-between px-7 py-8 md:px-12 md:py-10"
          >
            <div>
              <StarRating rating={items[index].rating} />
              <blockquote className="mt-5 text-lg leading-relaxed text-platinum md:text-xl">
                “{items[index].quote}”
              </blockquote>
            </div>
            <figcaption className="mt-7 flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cyan-300/30 bg-gradient-to-br from-cyan-400/20 to-blue-600/10 font-display text-lg font-bold text-cyan-200">
                {items[index].name.charAt(0)}
              </span>
              <div>
                <p className="font-display font-semibold text-white">{items[index].name}</p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
                  {items[index].detail}
                </p>
              </div>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={() => go(-1)}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-steel transition-all hover:border-cyan-300/50 hover:text-cyan-300"
          aria-label="Previous review"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex items-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDir(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={cn(
                "h-2 rounded-full transition-all duration-400",
                i === index ? "w-8 bg-gradient-to-r from-cyan-400 to-blue-500" : "w-2 bg-white/15 hover:bg-white/30"
              )}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={() => go(1)}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-steel transition-all hover:border-cyan-300/50 hover:text-cyan-300"
          aria-label="Next review"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
