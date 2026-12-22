import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Press & Media",
  description:
    "Book Dominic Anthony Pérignon for expert commentary and interviews. LolHiDominic brings clear perspective, sourced analysis, and a direct voice.",
  openGraph: {
    title: `Press & Media | ${site.shortName}`,
    description:
      "Book Dominic for expert commentary and interviews. LolHiDominic brings clear perspective and direct storytelling.",
    url: `${site.url}/press`,
    type: "website",
  },
  alternates: { canonical: "/press" },
};

const coverageAreas = [
  {
    topic: "Media literacy & misinformation",
    detail:
      "How stories get built, how they spread, and what reporters should actually ask about them.",
  },
  {
    topic: "Trans life and lived experience",
    detail:
      "A first-person perspective on healthcare, documentation, public space, and policy, delivered without the usual abstract framing.",
  },
  {
    topic: "Internet culture and platforms",
    detail:
      "How the feed, the algorithm, and the viral moment work together, explained by someone who watches them closely.",
  },
  {
    topic: "Representation in media",
    detail:
      "What actually changes, what is performative, and why the gap matters for the people in the story.",
  },
  {
    topic: "Travel and safety",
    detail:
      "Practical country context for queer travelers, with a sharp focus on what matters in the real world.",
  },
];

const pressLinks = [
  {
    outlet: "The News Movement",
    date: "December 2026",
    title: "Trans and Non-Binary Creators Slate HBO\u2019s New Series",
    detail: "Interviewed about HBO\u2019s Harry Potter series and why I won\u2019t be watching.",
    href: "https://www.instagram.com/p/DhBgrOojfnL/",
  },
  {
    outlet: "Feedspot",
    date: "December 2026",
    title: "Top Transgender Influencers in 2026",
    detail: "Ranked #46 of 89.",
    href: "https://influencers.feedspot.com/transgender_instagram_influencers/",
  },
  {
    outlet: "Las Vegas PRIDE Magazine",
    date: "November 2025",
    title: "Redefining Visibility Through Travel, Storytelling, and Community",
    detail: "A profile by Jake Naylor, from the 2025 Holiday Issue.",
    href: "https://lasvegaspride.org/2025/11/04/dominic-perignon/",
  },
  {
    outlet: "Nurx",
    date: "February 2021",
    title: "What Your Trans Friend Wishes You Knew",
    detail: "A first-person piece for the Nurx blog.",
    href: "https://www.nurx.com/blog/what-your-trans-friend-wishes-you-knew/",
  },
  {
    outlet: "Spectrum South",
    date: "September 2018",
    title: "Transouthern Youth",
    detail: "A profile by Megan Smith, from when I was 19 and living in Houston.",
    href: "https://spectrumsoutharc.com/transouthern-youth-dominic-anthony-green/",
  },
];

export default function PressPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <header className="max-w-3xl">
        <p className="eyebrow mb-4">Press &amp; media</p>
        <h1 className="font-display text-display-lg font-black text-ink text-balance">
          Book Dominic for commentary that cuts through the noise.
        </h1>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink/70">
          Dominic is the creator behind LolHiDominic. He offers expert interviews, analysis, and
          booked commentary with a direct, grounded voice. The work is sourced, clear, and built
          for journalists, producers, and podcasters who need real perspective.
        </p>
      </header>

      <div className="rule mt-14" />

      {/* What he covers */}
      <section className="mt-14" aria-labelledby="coverage-heading">
        <h2 id="coverage-heading" className="eyebrow mb-8">Coverage areas</h2>
        <div className="grid gap-px bg-ink/10 md:grid-cols-2">
          {coverageAreas.map((c) => (
            <div key={c.topic} className="bg-paper p-6">
              <h3 className="font-display text-lg font-extrabold text-ink">{c.topic}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{c.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="rule mt-14" />

      <section className="mt-14 grid gap-12 lg:grid-cols-2" aria-labelledby="coverage-past-heading">
        <div>
          <h2 id="coverage-past-heading" className="eyebrow mb-6">Appearances &amp; coverage</h2>
          <ul className="border-t border-ink/15">
            {pressLinks.map((item) => (
              <li key={item.href} className="border-b border-ink/15">
                <a href={item.href} target="_blank" rel="noreferrer" className="group block py-6">
                  <span className="block text-sm text-ink/70">{item.outlet} · {item.date}</span>
                  <span className="mt-1 block font-display text-2xl font-extrabold leading-tight text-ink group-hover:text-blue">{item.title} ↗</span>
                  <span className="mt-2 block leading-relaxed text-ink/70">{item.detail}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick facts for bookers */}
        <div className="space-y-0 border border-ink/15">
          <div className="border-b border-ink/10 px-6 py-4">
            <p className="eyebrow text-xs">Quick facts</p>
          </div>
          {[
            ["Location", "Available for remote and select in-person"],
            ["Format", "Audio, video, print, written Q&A"],
            ["Languages", "English"],
            ["Lead time", "Minimum 3 business days preferred"],
            ["Contact", site.email],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between border-b border-ink/10 px-6 py-3.5 last:border-0">
              <span className="font-display text-sm font-semibold text-ink/60">{label}</span>
              <span className="text-right font-display text-sm font-bold text-ink">{value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="mt-16 border border-ink/15 p-8 md:p-12">
        <p className="eyebrow mb-3">Book or inquire</p>
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">
          Send me the details.
        </h2>
        <p className="mt-4 max-w-prose text-ink/70">
          Tell me what you&rsquo;re working on, your outlet, and your timeline. I read press
          requests myself and respond to everything that fits.
        </p>
        <Link
          href="/contact"
          className="mt-7 inline-block bg-blue px-8 py-4 font-display text-sm font-bold uppercase tracking-label text-paper transition-colors hover:bg-blue/85"
        >
          Send a press inquiry
        </Link>
      </div>
    </div>
  );
}
