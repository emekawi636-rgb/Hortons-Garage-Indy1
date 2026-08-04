"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { ChevronRight, Phone, X } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "border-b border-white/10 bg-[#05080f]/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8">
          <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} home`}>
            <div className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl border border-cyan-300/30 bg-gradient-to-br from-[#0a1424] to-[#0a0f1a] shadow-[0_0_20px_rgba(0,229,255,0.15)]">
              <Image src="/logo.png" alt={site.name} width={44} height={44} className="object-contain" />
              <span className="absolute inset-0 rounded-xl border border-cyan-300/10 transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="leading-none">
              <p className="font-display text-[17px] font-bold tracking-wide text-white">
                HORTON&apos;S <span className="text-neon">GARAGE</span>
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.34em] text-steel">Indy · Precision Auto</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                  pathname === link.href ? "text-white" : "text-steel hover:text-white"
                )}
              >
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-cyan-300/25 bg-white/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${site.phone}`}
              className="flex items-center gap-2 text-sm font-semibold text-platinum transition-colors hover:text-cyan-300"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-cyan-300/25 bg-cyan-400/10 text-cyan-300">
                <Phone size={15} />
              </span>
              {site.phoneDisplay}
            </a>
            <Button href="/contact#book" size="sm" variant="primary">
              Book Now
            </Button>
          </div>

          <button
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <motion.span animate={open ? { rotate: 90 } : { rotate: 0 }}>
              <MenuIcon />
            </motion.span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-[#04060b]/97 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-[72px] items-center justify-between px-5">
              <p className="font-display text-lg font-bold text-white">
                HORTON&apos;S <span className="text-neon">GARAGE</span>
              </p>
              <button
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-6" aria-label="Mobile navigation">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between border-b border-white/5 py-4 font-display text-3xl font-semibold",
                      pathname === link.href ? "text-neon" : "text-white"
                    )}
                  >
                    {link.label}
                    <ChevronRight className="text-cyan-300/50" size={22} />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="grid grid-cols-2 gap-3 px-6 pb-10">
              <a
                href={`tel:${site.phone}`}
                className="glass flex items-center justify-center gap-2 rounded-full py-4 text-sm font-semibold text-white"
              >
                <Phone size={16} className="text-cyan-300" /> Call Now
              </a>
              <Link
                href="/contact#book"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 py-4 text-sm font-bold text-[#04060b]"
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MenuIcon() {
  return (
    <span className="flex flex-col gap-[5px]">
      <span className="h-[2px] w-5 rounded bg-current" />
      <span className="h-[2px] w-5 rounded bg-current" />
      <span className="h-[2px] w-5 rounded bg-current" />
    </span>
  );
}
