import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { Img } from "@/components/ui/img";
import { CtaBand } from "@/components/sections/cta-band";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Car maintenance guides, diagnostics explainers, and tire & brake tips from the technicians at Horton's Garage Indy.",
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHeader
        kicker="The Horton's journal"
        crumbs={[{ label: "Blog" }]}
        title={
          <>
            Car knowledge, <span className="text-neon">written by the bay.</span>
          </>
        }
        description="No fluff, no fear-mongering — just honest guides from the Indianapolis technicians who fix cars every day."
      />

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-7xl">
          <Link href={`/blog/${featured.slug}`} className="group mb-14 block">
            <article className="grid overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.025] transition-all duration-500 hover:border-cyan-300/35 lg:grid-cols-2">
              <div className="relative overflow-hidden">
                <Img src={featured.image} alt={featured.title} className="h-64 w-full lg:h-full" imgClassName="group-hover:scale-110" sizes="(min-width: 1024px) 50vw, 100vw" priority />
                <span className="absolute left-5 top-5 rounded-full border border-cyan-300/40 bg-[#04060b]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200 backdrop-blur">
                  Featured · {featured.tag}
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12">
                <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.15em] text-steel">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-cyan-300" /> {featured.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} className="text-cyan-300" /> {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold leading-tight text-white transition-colors group-hover:text-cyan-200 md:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-steel md:text-[15px]">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                  Read article <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </article>
          </Link>

          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <StaggerItem key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] transition-all duration-500 hover:border-cyan-300/35 hover:shadow-[0_20px_60px_-20px_rgba(0,180,255,0.25)]">
                    <div className="relative overflow-hidden">
                      <Img src={p.image} alt={p.title} className="aspect-[16/9] w-full" imgClassName="group-hover:scale-110" sizes="(min-width: 1024px) 33vw, 100vw" />
                      <span className="absolute left-4 top-4 rounded-full border border-cyan-300/40 bg-[#04060b]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200 backdrop-blur">
                        {p.tag}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.15em] text-steel">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={12} className="text-cyan-300" /> {p.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock size={12} className="text-cyan-300" /> {p.readTime}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-cyan-200">
                        {p.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">{p.excerpt}</p>
                      <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                        Read more <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </article>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
