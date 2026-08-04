import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import type { ReactNode } from "react";

export function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
  className,
  titleClassName,
}: {
  kicker: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "relative mb-14 max-w-3xl md:mb-20",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <Reveal>
        <span className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-cyan-300/25 bg-cyan-400/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 glow-line" />
          {kicker}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={cn(
            "font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl",
            titleClassName
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-steel md:text-lg">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
