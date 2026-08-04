import { stats } from "@/lib/data";
import { Counter } from "@/components/ui/counter";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

export function StatsBand() {
  return (
    <section className="relative px-5 md:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#070c16] via-[#0a1220] to-[#060a12]">
          <div className="tick-line absolute inset-x-0 top-0 h-14" />
          <div className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[100px]" />
          <Stagger className="relative grid grid-cols-2 gap-y-10 px-6 py-12 md:grid-cols-6 md:px-10 md:py-14">
            {stats.map((s) => (
              <StaggerItem key={s.label} className="flex flex-col items-center text-center">
                <span className="font-display text-4xl font-bold tracking-tight text-white md:text-[44px]">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} className="text-neon" />
                </span>
                <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-steel md:text-[11px]">
                  {s.label}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Reveal>
    </section>
  );
}
