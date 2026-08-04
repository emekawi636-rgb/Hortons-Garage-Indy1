"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Magnetic } from "./magnetic";
import { type ReactNode } from "react";

type Variant = "primary" | "ghost" | "outline" | "neon";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-wide transition-all duration-300 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-void";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-[#04060b] font-semibold shadow-[0_8px_30px_-6px_rgba(0,180,255,0.55)] hover:shadow-[0_12px_44px_-6px_rgba(0,180,255,0.75)] hover:brightness-110",
  neon:
    "border border-cyan-300/40 bg-cyan-400/10 text-cyan-200 backdrop-blur hover:border-cyan-300/80 hover:bg-cyan-400/20 hover:text-white hover:shadow-[0_0_28px_rgba(0,229,255,0.25)]",
  outline:
    "border border-white/15 bg-white/[0.03] text-platinum backdrop-blur hover:border-cyan-300/50 hover:bg-white/[0.06] hover:text-white",
  ghost: "text-steel hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-6 text-sm",
  lg: "h-[54px] px-8 text-[15px]",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  magnetic = true,
  target,
  onClick,
  type,
  ariaLabel,
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  magnetic?: boolean;
  target?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
}) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const inner = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
    </>
  );

  const el = href ? (
    <Link href={href} target={target} className={cls} aria-label={ariaLabel} onClick={onClick}>
      {inner}
    </Link>
  ) : (
    <button type={type ?? "button"} onClick={onClick} className={cls} aria-label={ariaLabel}>
      {inner}
    </button>
  );

  if (!magnetic) return el;
  return <Magnetic className="inline-block">{el}</Magnetic>;
}
