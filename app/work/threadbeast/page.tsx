import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PostLink from "@/components/PostLink";
import { site } from "@/lib/site";

const description = "Unboxings, fits, and a trip to the warehouse. My work with ThreadBeast from 2022 to 2025.";

export const metadata: Metadata = {
  title: "ThreadBeast: Streetwear, One Box at a Time",
  description,
  openGraph: { title: `ThreadBeast: Streetwear, One Box at a Time | ${site.shortName}`, description, url: `${site.url}/work/threadbeast`, type: "article" },
  alternates: { canonical: "/work/threadbeast" },
};

const reels = [
  { date: "June 2022", title: "My first box", body: "I filled out my style profile, my first box showed up, and I filmed the whole thing.", stats: "64.3K views · 1.9K likes", src: "/images/work/threadbeast-first-box.jpg", alt: "Dominic smiling and holding up a mint green ThreadBeast box", href: "https://www.instagram.com/reel/Ce1vQcgFMPS/" },
  { date: "August 2022", title: "This month’s fit", body: "Seven seconds. Maui and Sons, 7 For All Mankind, and Vans, all from one box.", stats: "60.9K views · 1.2K likes", src: "/images/work/threadbeast-monthly-fit.jpg", alt: "Dominic in a black hoodie and bucket hat with a black ThreadBeast box on his shoulder", href: "https://www.instagram.com/reel/ChGAzbCFXow/" },
  { date: "December 2024", title: "The new style profile", body: "They made the boxes more personal, so I showed people how it works.", stats: "43.6K views · 1K likes", src: "/images/work/threadbeast-style-profile.jpg", alt: "Dominic holding a mint green ThreadBeast box in front of his face", href: "https://www.instagram.com/reel/DEOfrY0JCeu/" },
];

const numbers = [["186K+", "views across four reels"], ["64.3K", "views on my first box", "https://www.instagram.com/reel/Ce1vQcgFMPS/"], ["4.7K", "likes across the same four reels"], ["2022–25", "from my first box to the latest post"]];

export default function ThreadBeastPage() {
  return (
    <div className="bg-bg text-ink">
      <section className="mx-auto max-w-[1320px] px-6 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24">
        <Link href="/work-with-me" className="eyebrow inline-block text-ink-muted transition hover:text-blue">← Back to work</Link>
        <p className="eyebrow mb-5 mt-12">Brand partnership · ThreadBeast</p>
        <h1 className="max-w-5xl font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-black leading-[0.86] tracking-[-0.06em]">Streetwear,<br /><span className="text-blue">one box</span><br />at a time.</h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink-muted md:text-2xl">I opened my first ThreadBeast box on camera in June 2022. In 2025 we were still working together.</p>
      </section>
      <div className="mx-auto max-w-[1320px] px-6 md:px-8"><div className="rule" /></div>

      <section className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="eyebrow mb-4">The partnership</p><h2 className="font-display text-3xl font-black tracking-tight md:text-4xl">It started with one box.</h2></div>
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-ink-muted">
            <p>ThreadBeast sends you a box of streetwear every month, picked for your style. You tell them what you like and your sizes, and they do the shopping.</p>
            <p>I filmed the first one and it kept going from there. More boxes. More fits. A visit to their warehouse in March 2023. My own discount code in 2025.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-surface">
        <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
          <p className="eyebrow mb-8">What I made</p>
          <div className="grid gap-6 md:grid-cols-3">
            {reels.map((r) => (
              <a key={r.href} href={r.href} target="_blank" rel="noreferrer" className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] border-[1.5px] border-ink bg-surface2">
                  <Image src={r.src} alt={r.alt} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                </div>
                <p className="eyebrow mt-6">{r.date}</p>
                <h3 className="mt-2 font-display text-3xl font-black">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{r.body}</p>
                <p className="mt-3 font-semibold">{r.stats}</p>
                <span className="mt-4 inline-block text-sm font-bold text-blue">Watch on Instagram ↗</span>
              </a>
            ))}
          </div>
          <p className="mt-12 text-lg text-ink-muted">Also: <a className="font-bold text-blue hover:underline" href="https://www.instagram.com/p/CqYqoCavkmE/" target="_blank" rel="noreferrer">the warehouse visit, March 2023</a> and <a className="font-bold text-blue hover:underline" href="https://www.instagram.com/reel/DGRAqflywbT/" target="_blank" rel="noreferrer">fresh fits, 0 effort, February 2025</a>.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
        <p className="eyebrow mb-8">The numbers</p>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 md:grid-cols-2">
          {numbers.map(([value, label, href]) => <PostLink key={value} href={href} label="Watch the reel" className="bg-bg p-8 md:p-10"><p className="font-display text-4xl font-black tracking-tight md:text-5xl">{value}</p><p className="mt-3 max-w-md text-sm uppercase tracking-[0.12em] text-ink-faint">{label}</p></PostLink>)}
        </div>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-faint">Instagram only. Four reels, June 2022 to February 2025.</p>
      </section>

      <section className="bg-blue px-6 py-20 text-bg md:px-8 md:py-28">
        <div className="mx-auto max-w-[1320px]">
          <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.24em]">Why it worked</p>
          <h2 className="max-w-4xl font-display text-4xl font-black leading-none md:text-5xl">You’re seeing it on me, not a mannequin.</h2>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed">Box shows up. I open it. I put it on. You see exactly what you’d get and how it looks on a real person. No big speech needed.</p>
          <Link href="/contact" className="mt-8 inline-flex rounded-full bg-bg px-7 py-4 text-sm font-bold text-ink transition hover:bg-ink hover:text-bg">Work with me →</Link>
        </div>
      </section>
    </div>
  );
}
