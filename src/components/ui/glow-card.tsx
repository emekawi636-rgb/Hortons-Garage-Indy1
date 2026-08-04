"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function GlowCard({
  children,
  className,
  glow = "rgba(0,229,255,0.16)",
}: {
  children: ReactNode;
  className?: string;
  glow?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty("--mx", `${x}px`);
    ref.current.style.setProperty("--my", `${y}px`);
    ref.current.style.setProperty("--glow", glow);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      whileHover={reduce ? {} : { y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={className}
      style={{ position: "relative" }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), var(--glow), transparent 65%)",
        }}
        aria-hidden
      />
      {children}
    </motion.div>
  );
}
