import { cn } from "@/lib/utils";

export function Marquee({
  items,
  reverse = false,
  className,
}: {
  items: { id: number; label: string }[];
  reverse?: boolean;
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={cn("relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]", className)}>
      <div
        className={cn("flex w-max gap-3", reverse ? "animate-marquee-reverse" : "animate-marquee")}
        aria-hidden={reverse}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item.id}-${i}`}
            className="flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 font-mono text-[13px] uppercase tracking-[0.22em] text-steel"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}
