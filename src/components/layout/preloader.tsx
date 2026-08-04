"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 1500;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04060b]"
      exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      aria-label="Loading"
    >
      <div className="grid-bg absolute inset-0 opacity-40" />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div className="absolute inset-0 animate-ping rounded-3xl bg-cyan-400/20" />
        <div className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-3xl border border-cyan-300/40 bg-gradient-to-br from-[#0a1424] to-[#0a0f1a] shadow-[0_0_60px_rgba(0,229,255,0.35)]">
          <Image src="/logo.png" alt="Horton's Garage Indy" width={72} height={72} className="object-contain" />
        </div>
      </motion.div>
      <div className="mt-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-steel">
        <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
        Precision Auto · Indy
      </div>
      <div className="mt-6 h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-600"
          style={{ width: `${count}%` }}
        />
      </div>
      <p className="mt-3 font-mono text-sm text-cyan-300">{count}%</p>
    </motion.div>
  );
}
