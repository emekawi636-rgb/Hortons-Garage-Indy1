"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { galleryItems } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Img } from "./img";

const cats = ["All", "Workshop", "Tires", "Service", "Diagnostics", "Vehicles"];

export function GalleryGrid() {
  const [cat, setCat] = useState("All");
  const [active, setActive] = useState<number | null>(null);

  const items = useMemo(
    () => (cat === "All" ? galleryItems : galleryItems.filter((i) => i.cat === cat)),
    [cat]
  );

  const next = useCallback(() => {
    setActive((a) => (a === null ? a : (a + 1) % items.length));
  }, [items.length]);

  const prev = useCallback(() => {
    setActive((a) => (a === null ? a : (a - 1 + items.length) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, next, prev]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "rounded-full border px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] transition-all duration-300",
              cat === c
                ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_rgba(0,229,255,0.15)]"
                : "border-white/10 bg-white/[0.03] text-steel hover:border-white/25 hover:text-white"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.button
              key={item.src}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActive(i)}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10"
            >
              <Img
                src={item.src}
                alt={item.alt}
                className="aspect-[4/3] w-full"
                imgClassName="group-hover:scale-110"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04060b]/90 via-[#04060b]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 opacity-0 transition-all duration-500 group-hover:opacity-100">
                <div className="text-left">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-300">{item.cat}</p>
                  <p className="mt-1 text-sm font-medium text-white">{item.alt}</p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur">
                  <Expand size={16} />
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {active !== null && items[active] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#02040a]/95 p-4 backdrop-blur-xl"
            onClick={() => setActive(null)}
          >
            <button
              className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-cyan-300/50"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <button
              className="absolute left-4 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-cyan-300/50 md:left-8"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              className="absolute right-4 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-cyan-300/50 md:right-8"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
            <motion.figure
              key={items[active].src}
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[85vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Img
                src={items[active].src}
                alt={items[active].alt}
                className="max-h-[80vh] w-full rounded-2xl border border-white/10"
                imgClassName="object-contain"
                sizes="100vw"
              />
              <figcaption className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-300">{items[active].cat}</p>
                  <p className="mt-1 text-sm text-platinum">{items[active].alt}</p>
                </div>
                <p className="font-mono text-xs text-steel">
                  {(active + 1).toString().padStart(2, "0")} / {items.length.toString().padStart(2, "0")}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
