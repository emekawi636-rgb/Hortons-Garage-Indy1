"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function AccordionItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="glass rounded-2xl transition-colors duration-300 hover:border-cyan-300/25">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8"
        aria-expanded={open}
      >
        <span className="font-display text-base font-medium text-platinum md:text-lg">{q}</span>
        <span
          className={cn(
            "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition-transform duration-300",
            open && "rotate-180 border-cyan-300/40 text-cyan-300"
          )}
        >
          <ChevronDown size={18} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-steel md:px-8 md:text-[15px]">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
