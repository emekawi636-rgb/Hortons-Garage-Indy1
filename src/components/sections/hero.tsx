"use client";

import dynamic from "next/dynamic";
import { ArrowRight, ChevronDown, Phone, ShieldCheck, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { WordReveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(() => import("@/components/three/hero-scene"), { ssr: false });

function useOpenState() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const compute = () => {
      const now = new Date();
      const day = now.getDay();
      const h = now.getHours();
      const mins = now.getMinutes();
      const t = h * 60 + mins;
      const isOpen = day >= 1 && day <= 5 && t >= 480 && t <= 1080;
      setOpen(isOpen);
    };
    compute();
    const t = setInterval(compute, 60000);
    return () => clearInterval(t);
  }, []);
  return open;
}

export function Hero() {
  const open = useOpenState();

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-10%] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-20%] right-[-10%] h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="absolute inset-0" aria-hidden>
        <HeroScene />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-16 pt-32 md:px-8 md:pt-36">
        <div className="max-w-3xl">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-[#04060b]/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300 backdrop-blur">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  open === null ? "bg-steel" : open ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" : "bg-crimson shadow-[0_0_10px_rgba(244,63,94,0.8)]"
                )}
              />
              {open === null ? "Indianapolis · IN" : open ? "Open Now · Mon–Fri 8–6" : "Closed · Opens Mon 8 AM"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#04060b]/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-platinum backdrop-blur">
              <Star size={12} className="fill-amber-400 text-amber-400" /> {site.googleRating} · {site.reviewCount}+ reviews
            </span>
          </div>

          <h1 className="font-display text-[13.5vw] font-bold leading-[0.95] tracking-tight text-white sm:text-7xl md:text-[86px] lg:text-[96px]">
            <WordReveal text="Precision auto" delay={0.25} />
            <br />
            <span className="text-neon">
              <WordReveal text="repair & tires." delay={0.42} />
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-steel md:text-lg">
            {site.tagline} in the heart of Indianapolis. Factory-grade diagnostics, transparent photo estimates, and a
            crew that explains everything in plain English — since {site.founded}.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/contact#book" size="lg">
              Book Appointment <ArrowRight size={17} />
            </Button>
            <Button href={`tel:${site.phone}`} variant="neon" size="lg">
              <Phone size={17} /> {site.phoneDisplay}
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-cyan-300" /> NAPA AutoCare backed
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" /> Photo estimates before any work
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" /> All makes &amp; models
            </span>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between">
          <div className="hidden items-end gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-steel/60 md:flex">
            <span className="text-cyan-300">01</span> / 07 — Scroll to explore
          </div>
          <a
            href="#services"
            className="group flex flex-col items-center gap-3 text-steel transition-colors hover:text-cyan-300"
            aria-label="Scroll to services"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.3em]">Scroll</span>
            <span className="flex h-12 w-7 items-start justify-center rounded-full border border-white/20 p-1.5">
              <ChevronDown size={14} className="animate-bounce" />
            </span>
          </a>
          <div className="hidden font-mono text-[11px] uppercase tracking-[0.3em] text-steel/60 md:flex">
            Indianapolis · IN <span className="mx-2 text-cyan-300">·</span> {site.phoneDisplay}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#04060b] to-transparent" />
    </section>
  );
}
