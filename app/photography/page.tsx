import type { Metadata } from "next";
import { site } from "@/lib/site";
import { events, food, hotels } from "@/lib/photos";

const description = "Hotel, food, drink and event photography by Dominic Pérignon, Los Angeles.";
export const metadata: Metadata = {
  title: "Photography",
  description,
  openGraph: { title: `Photography | ${site.shortName}`, description, url: `${site.url}/photography`, type: "website", images: ["/images/portfolio/hotel-bathtub.jpg"] },
  alternates: { canonical: "/photography" },
};

const sections = [
  { id: "hotels", title: "Hotels and hospitality", photos: hotels },
  { id: "food", title: "Food and drinks", photos: food },
  { id: "events", title: "Events and nightlife", photos: events },
];

export default function PhotographyPage() {
  return (
    <div className="bg-bg text-ink">
      <section className="mx-auto max-w-[1440px] px-5 pb-10 pt-14 md:px-10 md:pt-20">
        <p className="eyebrow mb-5">Portfolio · Los Angeles</p>
        <h1 className="font-display text-[clamp(2.4rem,6.5vw,5.25rem)] font-black leading-[.86] tracking-[-.06em]">Photography.</h1>
        <p className="mt-6 max-w-xl text-xl leading-relaxed">Hotels, food and drinks, events and nightlife. All shot by me.</p>
        <nav aria-label="Photo sections" className="mt-8 flex flex-wrap gap-2">{sections.map((s) => <a key={s.id} href={`#${s.id}`} className="tag">{s.title}</a>)}</nav>
      </section>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-10 md:px-10 md:py-16">
          <h2 className="mb-8 font-display text-3xl font-black md:text-4xl">{s.title}</h2>
          <div className="columns-2 gap-3 md:gap-4 lg:columns-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {s.photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" className="mb-3 h-auto w-full break-inside-avoid rounded-xl md:mb-4" />)}
          </div>
        </section>
      ))}
      <section className="mt-10 bg-blue px-5 py-20 text-bg md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="font-display text-4xl font-black leading-[.9] md:text-5xl">Have a space worth shooting?</h2>
          <a href={`mailto:${site.email}?subject=Photo%20shoot`} className="mt-8 inline-flex rounded-full bg-bg px-7 py-4 text-sm font-bold text-ink transition hover:bg-ink hover:text-bg">Book a shoot →</a>
          <p className="mt-4">{site.email}</p>
        </div>
      </section>
    </div>
  );
}
