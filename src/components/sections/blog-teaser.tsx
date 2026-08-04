import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { Img } from "@/components/ui/img";

export function BlogTeaser() {
  const posts = blogPosts.slice(0, 3);
  return (
    <section className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            kicker="From the bay"
            title={
              <>
                Knowledge worth <span className="text-neon">shifting gears for.</span>
              </>
            }
            className="mb-8 md:mb-10"
          />
          <Link
            href="/blog"
            className="group mb-14 hidden items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300 transition-colors hover:text-white md:inline-flex md:mb-20"
          >
            All articles <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <Stagger className="grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <StaggerItem key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] transition-all duration-500 hover:border-cyan-300/35 hover:shadow-[0_20px_60px_-20px_rgba(0,180,255,0.25)]">
                  <div className="relative overflow-hidden">
                    <Img
                      src={p.image}
                      alt={p.title}
                      className="aspect-[16/9] w-full"
                      imgClassName="group-hover:scale-110"
                      sizes="(min-width: 1024px) 33vw, 100vw"
                    />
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

        <div className="mt-10 text-center md:hidden">
          <Link href="/blog" className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            All articles →
          </Link>
        </div>
      </div>
    </section>
  );
}
