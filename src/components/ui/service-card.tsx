"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Service } from "@/lib/data";
import { GlowCard } from "@/components/ui/glow-card";
import { Icon } from "@/components/ui/icon";

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <GlowCard className="group h-full rounded-3xl" glow="rgba(0,229,255,0.13)">
      <Link
        href={`/services/${service.slug}`}
        className="card-sheen relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition-all duration-500 hover:border-cyan-300/35 md:p-8"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="flex items-start justify-between">
          <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-cyan-300/25 bg-gradient-to-br from-cyan-400/15 to-blue-600/10 text-cyan-300 transition-all duration-500 group-hover:shadow-[0_0_28px_rgba(0,229,255,0.3)]">
            <Icon name={service.icon} size={26} />
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-steel transition-all duration-500 group-hover:rotate-45 group-hover:border-cyan-300/40 group-hover:text-cyan-300">
            <ArrowUpRight size={18} />
          </span>
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold text-white transition-colors group-hover:text-cyan-200">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">{service.short}</p>

        <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel/80">{service.duration}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300/90">
            {index.toString().padStart(2, "0")}
          </span>
        </div>
      </Link>
    </GlowCard>
  );
}
