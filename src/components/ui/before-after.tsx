"use client";

import { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { img } from "@/lib/data";
import { Img } from "./img";

export function BeforeAfter() {
  const [pos, setPos] = useState(55);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = (clientX: number) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(92, Math.max(8, pct)));
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-[28px] border border-white/10"
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      role="slider"
      aria-label="Before and after comparison slider"
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="absolute inset-0">
        <Img
          src={img("1560958089-b8a1929cea89")}
          alt="After — fresh wheels and aligned ride"
          className="h-full w-full"
          imgClassName="object-cover"
          sizes="100vw"
        />
        <span className="absolute left-4 top-4 rounded-full border border-cyan-300/40 bg-[#04060b]/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-200 backdrop-blur">
          After
        </span>
      </div>

      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <div className="absolute inset-0 grayscale-[0.65] contrast-75 brightness-[0.6]">
          <Img
            src={img("1560958089-b8a1929cea89")}
            alt="Before — worn wheels in need of alignment"
            className="h-full w-full"
            imgClassName="object-cover"
            sizes="100vw"
          />
        </div>
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#04060b]/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur">
          Before
        </span>
      </div>

      <div className="absolute inset-y-0 z-10" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -left-px w-[2px] bg-gradient-to-b from-cyan-300 via-sky-400 to-blue-600 glow-line" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/50 bg-[#04060b]/90 p-3 text-cyan-300 shadow-[0_0_30px_rgba(0,229,255,0.35)]">
          <ChevronsLeftRight size={18} />
        </div>
      </div>
    </div>
  );
}
