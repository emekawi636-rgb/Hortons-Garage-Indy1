import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { Img } from "@/components/ui/img";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date, images: [post.image] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <article>
        <section className="relative overflow-hidden px-5 pb-10 pt-36 md:px-8 md:pt-44">
          <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_20%,transparent_75%)]" />
          <div className="pointer-events-none absolute left-1/2 top-[-180px] h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[140px]" />
          <div className="relative mx-auto max-w-3xl">
            <Reveal>
              <Link href="/blog" className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-steel transition-colors hover:text-cyan-300">
                <ArrowLeft size={14} /> All articles
              </Link>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-cyan-300/40 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200">
                  {post.tag}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-steel">
                  <Calendar size={12} className="text-cyan-300" /> {post.date}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-steel">
                  <Clock size={12} className="text-cyan-300" /> {post.readTime}
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
                {post.title}
              </h1>
            </Reveal>
          </div>
        </section>

        <section className="relative px-5 md:px-8">
          <Reveal>
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[28px] border border-white/10">
              <Img src={post.image} alt={post.title} className="aspect-[16/9] w-full" imgClassName="object-cover" priority sizes="100vw" />
            </div>
          </Reveal>
        </section>

        <section className="relative px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="text-lg leading-relaxed text-platinum md:text-xl">{post.excerpt}</p>
            </Reveal>
            <div className="mt-10 space-y-10">
              {post.content.map((sec, i) => (
                <Reveal key={sec.h} delay={i * 0.05}>
                  <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">{sec.h}</h2>
                  <p className="mt-4 leading-relaxed text-steel">{sec.p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="glass mt-12 rounded-3xl p-8 text-center">
                <p className="font-display text-xl font-semibold text-white">Need this looked at on your car?</p>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                  Bring it to {site.name} and we&apos;ll diagnose it properly — with photos, an itemized estimate, and no pressure.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  <Link href="/contact#book" className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-7 py-3 text-sm font-bold text-[#04060b] transition-all hover:brightness-110">
                    Book Appointment
                  </Link>
                  <a href={`tel:${site.phone}`} className="rounded-full border border-cyan-300/40 bg-cyan-400/10 px-7 py-3 text-sm font-semibold text-cyan-200 transition-all hover:bg-cyan-400/20 hover:text-white">
                    Call {site.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </article>

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading kicker="Keep reading" title={<>More from <span className="text-neon">the bay.</span></>} />
          <div className="grid gap-5 md:grid-cols-2">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
                <article className="flex overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] transition-all duration-500 hover:border-cyan-300/35">
                  <Img src={p.image} alt={p.title} className="w-32 shrink-0 md:w-44" imgClassName="group-hover:scale-110" sizes="200px" />
                  <div className="flex flex-col justify-center p-5 md:p-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">{p.tag}</span>
                    <h3 className="mt-2 font-display text-base font-semibold leading-snug text-white transition-colors group-hover:text-cyan-200 md:text-lg">
                      {p.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                      Read more <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
