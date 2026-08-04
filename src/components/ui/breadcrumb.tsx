import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/lib/site";

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.2em] text-steel">
      <Link href="/" className="transition-colors hover:text-cyan-300">
        {site.name}
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          <ChevronRight size={13} className="text-cyan-300/60" />
          {item.href ? (
            <Link href={item.href} className="transition-colors hover:text-cyan-300">
              {item.label}
            </Link>
          ) : (
            <span className="text-platinum">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
