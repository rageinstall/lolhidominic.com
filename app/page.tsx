import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Transgender Content Creator · Storyteller · Los Angeles",
  description: site.description,
  openGraph: { title: `${site.name}: Transgender Content Creator · Storyteller · Los Angeles`, description: site.description, url: site.url, type: "website" },
  alternates: { canonical: "/" },
};

const stats = [
  ["174K", "Instagram followers"],
  ["100K+", "TikTok followers"],
  ["58K", "Facebook followers"],
  ["1.8K", "YouTube subscribers"],
];

const featured = [
  { title: "DC Pride → WorldPride DC", type: "Cultural campaign · 2024 → 2025", body: "Two years. One evolving story. A personal point of view carried from DC Pride into WorldPride.", href: "/work/dc-pride-worldpride", tone: "bg-pink" },
  { title: "Fossil: Made For This", type: "Brand campaign", body: "A short film about my own story and one question: what are you made for?", href: "/work/fossil-made-for-this", tone: "bg-blue text-white" },
  { title: "Portland Pride 2024", type: "Destination campaign", body: "A Pride trip turned into a city story about queer community, local culture, and lived experience.", href: "/work/portland-pride", tone: "bg-lime" },
];

export default function HomePage() {
  return (
    <div className="bg-bg text-ink">
      <section className="relative flex min-h-[calc(100svh-77px)] flex-col overflow-hidden">
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 px-5 pt-14 md:px-10 md:pt-16">
          <div className="flex w-full max-w-xl flex-col justify-center gap-7 lg:gap-9">
            <div className="hero-in hero-step-headline" style={{ "--d": "0s" } as React.CSSProperties}>
              <p className="eyebrow mb-6">Creator · Storyteller · Los Angeles</p>
              <h1 className="font-display text-[clamp(2.6rem,6.4vw,4.8rem)] font-black leading-[.92] tracking-[-.045em]">hi, i’m <span className="text-blue">dominic.</span></h1>
            </div>

            {/* Photo: in-flow, centered, on mobile/tablet only — desktop version bleeds off the right edge below */}
            <div className="hero-in hero-step-photo relative mx-auto w-[260px] sm:w-[300px] lg:hidden" style={{ "--d": ".15s" } as React.CSSProperties}>
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/dominic-hero-cutout.png"
                  alt="Dominic"
                  fill
                  priority
                  sizes="300px"
                  className="object-contain object-top [mask-image:linear-gradient(to_bottom,black_75%,transparent_97%)] [-webkit-mask-image:linear-gradient(to_bottom,black_75%,transparent_97%)]"
                />
              </div>
            </div>

            <div className="hero-in hero-step-intro" style={{ "--d": ".3s" } as React.CSSProperties}>
              <p className="text-lg leading-relaxed md:text-xl">I make videos and tell stories that make people feel less alone.</p>
              <div className="mt-7 flex flex-wrap gap-3"><Link href="/contact" className="btn-primary">Work with me ↗</Link><Link href="/about" className="btn-ghost">My story</Link></div>
            </div>
          </div>
        </div>

        {/* Desktop-only: large photo standing on the banner, bled off the viewport's right edge */}
        <div
          className="hero-in hero-step-photo pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[40vw] max-w-[580px] items-end justify-end overflow-hidden lg:flex"
          style={{ "--d": ".15s" } as React.CSSProperties}
        >
          <div className="relative h-[80%] w-full translate-x-[16%]">
            <Image
              src="/images/dominic-hero-cutout.png"
              alt="Dominic"
              fill
              priority
              sizes="580px"
              className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_82%,transparent_99%)] [-webkit-mask-image:linear-gradient(to_bottom,black_82%,transparent_99%)]"
            />
          </div>
        </div>

        <div className="marquee relative z-20"><div className="marquee-track">{[1,2].map((copy) => <div className="flex" key={copy}><span className="marquee-item">video</span><span className="marquee-item">storytelling</span><span className="marquee-item">transgender creator</span><span className="marquee-item">transmasculine representation</span><span className="marquee-item">brand partnerships</span><span className="marquee-item">community</span><span className="marquee-item">los angeles</span></div>)}</div></div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="eyebrow mb-5">Why I create</p></div>
          <div className="max-w-4xl"><h2 className="font-display text-3xl font-black leading-[.95] md:text-5xl">I couldn’t see myself anywhere in the world. So I started creating.</h2><div className="mt-8 grid gap-6 text-lg leading-relaxed md:grid-cols-2"><p>I wanted to meet people like me, have more positive conversations, and build a life that felt happy. At first, that meant fashion-forward videos, favorite music, and experimenting with edits.</p><p>Then I moved to Los Angeles in November 2024. My creativity opened up, the support got louder, and creating stopped feeling like something I was trying. It became something I was building.</p></div><Link href="/about" className="mt-8 inline-flex font-bold text-blue hover:underline">Read my story →</Link></div>
        </div>
      </section>

      <section className="border-y border-black/15 bg-surface"><div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-4">{stats.map(([value, label], i) => <div key={label} className={`px-5 py-9 ${i < 3 ? "border-r border-black/15" : ""} md:px-8 md:py-12`}><p className="font-display text-3xl font-black tracking-[-.05em] md:text-4xl">{value}</p><p className="mt-2 max-w-[170px] text-xs font-bold uppercase tracking-[.12em] text-ink-muted">{label}</p></div>)}</div></section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="mb-12 flex items-end justify-between gap-6"><div><p className="eyebrow mb-5">Selected work</p><h2 className="font-display text-3xl font-black tracking-[-.05em] md:text-5xl">Stories I’ve made.</h2></div><Link href="/work-with-me" className="hidden font-bold text-blue md:block">See all work →</Link></div>
        <div className="grid gap-5 lg:grid-cols-3">{featured.map((item, i) => <Link href={item.href as any} key={item.title} className={`work-card ${item.tone} ${i === 1 ? "lg:mt-16" : i === 2 ? "lg:mt-8" : ""} p-7 md:p-9`}><div className="flex items-start justify-between gap-4"><span className="text-[10px] font-extrabold uppercase tracking-[.16em] opacity-70">{item.type}</span><span className="arrow text-2xl">↗</span></div><div className="mt-28 md:mt-40"><h3 className="font-display text-3xl font-black leading-[.95] md:text-4xl">{item.title}</h3><p className="mt-4 max-w-md text-sm leading-relaxed opacity-80">{item.body}</p></div></Link>)}</div>
      </section>

      <section className="bg-red px-5 py-20 md:px-10 md:py-28"><div className="mx-auto max-w-[1440px]"><p className="mb-5 text-[10px] font-extrabold uppercase tracking-[.16em]">The bigger picture</p><div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-end"><h2 className="font-display text-3xl font-black leading-[.9] tracking-[-.055em] md:text-5xl">I want trans men to see themselves, and share more of our own stories.</h2><div><p className="text-lg leading-relaxed">Transmasculine people are rarely at the forefront of media productions. I’m interested in closing that gap through videos, collaborations, and experiences that make people feel included and powerful.</p><a href="https://www.ttimemedia.org" className="btn-ghost mt-8 bg-bg">See T-Time Media →</a></div></div></div></section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28"><div className="card grid gap-8 bg-pink p-8 md:grid-cols-[1fr_auto] md:items-end md:p-12"><div><p className="eyebrow mb-5 text-ink">Have an idea?</p><h2 className="max-w-4xl font-display text-4xl font-black leading-[.9] md:text-5xl">Let’s make people feel something.</h2></div><Link href="/contact" className="btn-primary bg-ink">Start a conversation ↗</Link></div></section>
    </div>
  );
}
