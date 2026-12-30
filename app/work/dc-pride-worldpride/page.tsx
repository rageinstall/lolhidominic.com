import type { Metadata } from "next";
import Link from "next/link";
import PostLink from "@/components/PostLink";
import { site } from "@/lib/site";

const description = "My first DC Pride in 2024, and going back for WorldPride in 2025.";

export const metadata: Metadata = {
  title: "DC Pride → WorldPride DC",
  description,
  openGraph: { title: `DC Pride → WorldPride DC | ${site.shortName}`, description, url: `${site.url}/work/dc-pride-worldpride`, type: "website" },
  alternates: { canonical: "/work/dc-pride-worldpride" },
};

const ig = "https://www.instagram.com";

const stats2024 = [
  ["35.6K", "views", "“hi my name is anxiety.” reel", `${ig}/reel/C8IbvojSFCs/`],
  ["20.1K", "views", "First Capital Pride with my best friend", `${ig}/reel/C8sSItwyumZ/`],
  ["5K", "likes", "Photos from the weekend", `${ig}/p/C8ADWsyOL9u/`],
];

const stats2025 = [
  ["374K+", "views", "Across eight WorldPride posts"],
  ["75.7K", "views", "“POV: you brought your ma’s”", `${ig}/p/DKr8Uo6xsIo/`],
  ["72.5K", "views", "“This is love.”", `${ig}/p/DKkNeyBs0fY/`],
  ["43K", "views", "“No audio needed” reel", `${ig}/reel/DKzaGoAM8YZ/`],
];

const more = [
  ["Getting ready for WorldPride", `${ig}/p/DI7eyxwTxCl/`],
  ["Trans Pride DC weekend", `${ig}/reel/DJsb90vSI9h/`],
  ["The photo recap", `${ig}/p/DK-HsQyPE8k/`],
  ["The quiet moments", `${ig}/reel/DLIs7Asz1Xw/`],
];

export default function DcPrideWorldPridePage() {
  return (
    <div className="bg-bg text-ink">
      <section className="mx-auto max-w-[1320px] px-6 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24">
        <Link href="/work-with-me" className="eyebrow inline-block text-ink-muted transition hover:text-blue">← Back to work</Link>
        <p className="eyebrow mb-5 mt-12 text-blue">Washington, D.C. · 2024 → 2025</p>
        <h1 className="max-w-6xl font-display text-[clamp(2.6rem,6vw,5.25rem)] font-black leading-[0.86] tracking-[-0.06em]">DC Pride <span className="text-blue">→</span><br />WorldPride DC</h1>
        <p className="mt-8 max-w-2xl font-display text-2xl font-semibold leading-tight md:text-3xl">I went once. Then I got to go back.</p>
      </section>

      <div className="mx-auto max-w-[1320px] px-6 md:px-8"><div className="rule" /></div>

      <section className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="eyebrow mb-4">The story</p><h2 className="font-display text-3xl font-black tracking-tight md:text-4xl">Two years. Same city. Way bigger party.</h2></div>
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-ink-muted">
            <p>June 2024 was my first time celebrating Pride in D.C. I went with my best friend, and it turned into one of my favorite Pride parades ever.</p>
            <p>In 2025, D.C. hosted WorldPride, and Capital Pride turned 50. I came back to cover it: the Human Rights Conference, the parade, the street festival, and the March on Washington.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-surface">
        <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div><p className="eyebrow mb-4 text-blue">2024</p><h2 className="font-display text-4xl font-black md:text-5xl">DC Pride</h2></div>
            <p className="max-w-xl text-lg leading-relaxed text-ink-muted">The first one was personal. My best friend, new people, a lot of joy, and some anxiety too.</p>
          </div>
          <div className="grid gap-px bg-black/10 md:grid-cols-3">
            {stats2024.map(([value, label, detail, href]) => <Metric key={detail} href={href} value={value} label={label} detail={detail} />)}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <StoryCard href={`${ig}/reel/C8IbvojSFCs/`} image="/images/work/dc-anxiety.jpg" imageAlt="Dominic and his best friend laughing in the crowd at a Pride concert" title="“hi my name is anxiety. (:”" body="Pride can be the best day of your year and still make you nervous. I said that part out loud." />
            <StoryCard href={`${ig}/reel/C8sSItwyumZ/`} image="/images/work/dc-first-pride.jpg" imageAlt="Dominic holding a trans flag next to his best friend" title="Me and my best friend" body="Our first Capital Pride together. Grateful for the memories and the friends we made." />
          </div>
          <p className="mt-6 text-sm text-ink-faint">2024 photos by @ksubsara.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="eyebrow mb-4 text-blue">2025</p><h2 className="font-display text-4xl font-black md:text-5xl">WorldPride DC</h2></div>
          <div className="space-y-6 text-lg leading-relaxed text-ink-muted">
            <p>This one was huge, so I worked it from start to finish. Before: what’s happening and how to get there. During: the parade, the parties, the protest. After: what it all meant.</p>
            <p>I brought my moms. We marched for the ones who can’t. And I found some quiet between all of it.</p>
          </div>
        </div>

        <div className="mt-14 grid gap-px bg-black/10 md:grid-cols-2 lg:grid-cols-4">
          {stats2025.map(([value, label, detail, href]) => <Metric key={detail} href={href} value={value} label={label} detail={detail} />)}
        </div>
        <p className="mt-6 text-sm text-ink-faint">Instagram only. April to June 2025.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <StoryCard href={`${ig}/p/DKr8Uo6xsIo/`} image="/images/work/dc-moms.jpg" imageAlt="Dominic walking through WorldPride with his moms, the Capitol behind them" title="I brought my ma’s" body="The most viewed post of the whole trip. Not a headliner. Not a float. My moms." />
          <StoryCard href={`${ig}/p/DKdBSxHzsz3/`} image="/images/work/dc-game-plan.jpg" imageAlt="World Pride 2025, DC is the moment, cover with Dominic walking in the parade" title="The game plan" body="Dates, events, and where to find me, posted the day before I landed. 44.3K views and 197 shares." />
        </div>
        <p className="mt-10 max-w-3xl text-lg leading-relaxed text-ink-muted">More from WorldPride: {more.map(([label, href], i) => <span key={href}>{i > 0 ? " · " : ""}<a href={href} target="_blank" rel="noreferrer" className="font-bold text-blue hover:underline">{label}</a></span>)}</p>
      </section>

      <section className="border-y border-black/10 bg-surface">
        <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
          <p className="eyebrow mb-5 text-blue">Why it worked</p>
          <h2 className="max-w-5xl font-display text-3xl font-black leading-[0.95] tracking-tight md:text-5xl">I wasn’t reporting on Pride. I was at Pride.</h2>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-ink-muted">You got the dates and the details. You also got my best friend, my moms, and the parts that made me nervous. That’s what makes people feel like they’re there with you.</p>
        </div>
      </section>

      <section className="bg-blue px-6 py-20 text-bg md:px-8 md:py-28">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="max-w-4xl font-display text-4xl font-black leading-none md:text-5xl">Let’s make something people actually want to watch.</h2>
          <Link href="/contact" className="mt-8 inline-flex rounded-full bg-bg px-7 py-4 text-sm font-bold text-ink transition hover:bg-ink hover:text-bg">Work with me →</Link>
        </div>
      </section>
    </div>
  );
}

function Metric({ value, label, detail, href }: { value: string; label: string; detail: string; href?: string }) {
  return <PostLink href={href} className="bg-bg p-7 md:p-8"><p className="font-display text-3xl font-black md:text-4xl">{value}</p><p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-blue">{label}</p><p className="mt-4 text-sm leading-relaxed text-ink-muted">{detail}</p></PostLink>;
}

function StoryCard({ title, body, href, image, imageAlt }: { title: string; body: string; href?: string; image?: string; imageAlt?: string }) {
  return <PostLink href={href} image={image} imageAlt={imageAlt} className="border border-black/10 bg-bg p-7 md:p-8"><h3 className="font-display text-2xl font-black">{title}</h3><p className="mt-4 leading-relaxed text-ink-muted">{body}</p></PostLink>;
}
