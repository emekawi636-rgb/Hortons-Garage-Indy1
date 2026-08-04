import { type ReactNode } from "react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function PageHeader({
  kicker,
  title,
  description,
  crumbs,
  children,
  align = "center",
}: {
  kicker: string;
  title: ReactNode;
  description?: string;
  crumbs: { label: string; href?: string }[];
  children?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <section className="relative overflow-hidden px-5 pb-14 pt-36 md:px-8 md:pb-20 md:pt-44">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-180px] h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[140px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#04060b] to-transparent" />

      <div className={cn("relative mx-auto max-w-7xl", align === "center" && "text-center")}>
        <Reveal>
          <div className={cn("mb-8", align === "center" && "flex justify-center")}>
            <Breadcrumb items={crumbs} />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <span className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-cyan-300/25 bg-cyan-400/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 glow-line" />
            {kicker}
          </span>
        </Reveal>
        <Reveal delay={0.14}>
          <h1 className="max-w-4xl font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl">
            {title}
          </h1>
        </Reveal>
        {description ? (
          <Reveal delay={0.22}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-steel md:text-lg">{description}</p>
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}
