import type { Metadata } from "next";
import Link from "next/link";
import PostLink from "@/components/PostLink";
import { site } from "@/lib/site";

const description = "A short film I made with Fossil about my story and the question: what are you made for?";
const film = "https://www.instagram.com/reel/C20l4Oav9cm/";

export const metadata: Metadata = {
  title: "Fossil: Made For This",
  description,
  openGraph: { title: `Fossil: Made For This | ${site.shortName}`, description, url: `${site.url}/work/fossil-made-for-this`, type: "website" },
  alternates: { canonical: "/work/fossil-made-for-this" },
};

const beats = [
  ["01", "Find your place", "It opens quiet. Then I talk about getting to a place where I could finally speak my truth."],
  ["02", "Right here, right now", "The watch is on my wrist while I live my life. It never stops the story to pose."],
  ["03", "Share the journey", "Why I make T-Time: to share pieces of my journey, keep creating, and maybe help somebody else."],
  ["04", "Made for this", "It ends on you. “What were you made for?” I don’t answer that one."],
];

export default function FossilMadeForThisPage() {
  return (
    <div className="bg-bg text-ink">
      <section className="mx-auto max-w-[1320px] px-6 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24">
        <Link href="/work-with-me" className="eyebrow inline-block text-ink-muted transition hover:text-blue">← Back to work</Link>
        <p className="eyebrow mb-5 mt-12 text-blue">Fossil · February 2024</p>
        <h1 className="max-w-6xl font-display text-[clamp(2.8rem,6.5vw,5.5rem)] font-black leading-[0.84] tracking-[-0.06em]">Made<br /><span className="text-blue">For This.</span></h1>
        <p className="mt-8 max-w-3xl font-display text-2xl font-semibold leading-tight md:text-4xl">Fossil asked what I was made for. I made a film about it.</p>
        <a href={film} target="_blank" rel="noreferrer" className="btn-primary mt-8">Watch the film ↗</a>
      </section>

      <div className="mx-auto max-w-[1320px] px-6 md:px-8"><div className="rule" /></div>

      <section className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="eyebrow mb-4">The film</p><h2 className="font-display text-3xl font-black tracking-tight md:text-4xl">A watch inside a real life.</h2></div>
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-ink-muted">
            <p>This was a T-Time Media production for Fossil’s #MadeForThis campaign. I shared a piece of my heart in it.</p>
            <p>You see me at a table with my laptop, driving, setting up a camera, talking with a friend, and editing late at night. Warm rooms, dark blue nights, and the watch right there with me the whole time.</p>
            <PostLink href={film} label="Watch the film" image="/images/work/fossil-film.jpg" imageAlt="Title card from the Fossil Made For This film" className="!mt-10 max-w-[360px]"><span className="block font-display text-2xl font-black text-ink">Made For This</span></PostLink>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-surface">
        <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
          <p className="eyebrow mb-8 text-blue">How it moves</p>
          <div className="grid gap-px bg-black/10 md:grid-cols-2">
            {beats.map(([number, title, body]) => <article key={number} className="bg-bg p-8 md:p-10"><span className="font-mono text-xs text-blue">{number}</span><h3 className="mt-6 font-display text-3xl font-black">{title}</h3><p className="mt-4 leading-relaxed text-ink-muted">{body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
        <p className="eyebrow mb-8">The numbers</p>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 md:grid-cols-2">
          {[["48.4K", "views on Instagram"], ["597", "likes"]].map(([value, label]) => <PostLink key={label} href={film} label="Watch the film" className="bg-bg p-8 md:p-10"><p className="font-display text-4xl font-black tracking-tight md:text-5xl">{value}</p><p className="mt-3 text-sm uppercase tracking-[0.12em] text-ink-faint">{label}</p></PostLink>)}
        </div>
      </section>

      <section className="bg-blue px-6 py-20 text-bg md:px-8 md:py-28">
        <div className="mx-auto max-w-[1320px]">
          <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.24em]">Why it worked</p>
          <h2 className="max-w-4xl font-display text-4xl font-black leading-none md:text-5xl">The watch is in it. The story is mine.</h2>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed">Take the watch out and there’s still a story worth watching. That’s how I want every brand video to feel.</p>
          <Link href="/contact" className="mt-8 inline-flex rounded-full bg-bg px-7 py-4 text-sm font-bold text-ink transition hover:bg-ink hover:text-bg">Work with me →</Link>
        </div>
      </section>
    </div>
  );
}
