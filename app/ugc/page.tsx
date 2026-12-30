import type { Metadata } from "next";
import { site } from "@/lib/site";

const description = "Short vertical videos for brands by Dominic Pérignon, a content creator in Los Angeles.";
export const metadata: Metadata = {
  title: "UGC Videos",
  description,
  openGraph: { title: `UGC Videos | ${site.shortName}`, description, url: `${site.url}/ugc`, type: "website", images: ["/videos/ugc/plume-trans-awareness.jpg"] },
  alternates: { canonical: "/ugc" },
};

// Best video first.
const videos = [
  { file: "plume-trans-awareness", product: "Plume Clinic", type: "Testimonial" },
  { file: "taimi-app", product: "Taimi app", type: "Testimonial" },
  { file: "poizon-sneakers", product: "POIZON sneakers", type: "Unboxing and try-on" },
];

export default function UgcPage() {
  return (
    <div className="bg-bg text-ink">
      <section className="mx-auto max-w-[1320px] px-5 pb-12 pt-14 md:px-10 md:pt-20">
        <p className="eyebrow mb-5">UGC</p>
        <h1 className="font-display text-[clamp(2.6rem,6.5vw,5.25rem)] font-black leading-[.86] tracking-[-.06em]">Videos<br /><span className="text-blue">for brands.</span></h1>
        <p className="mt-8 max-w-xl text-xl leading-relaxed">I make short, honest videos that show how a product fits into real life.</p>
      </section>
      <section className="mx-auto max-w-[1320px] px-5 pb-20 md:px-10 md:pb-28">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v) => (
            <figure key={v.file}>
              <video controls playsInline preload="none" poster={`/videos/ugc/${v.file}.jpg`} aria-label={`${v.product}: ${v.type}`} className="aspect-[9/16] w-full rounded-[20px] border-[1.5px] border-ink bg-ink object-cover">
                <source src={`/videos/ugc/${v.file}.mp4`} type="video/mp4" />
              </video>
              <figcaption className="mt-4"><span className="block font-display text-2xl font-black">{v.product}</span><span className="text-ink-muted">{v.type}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="bg-[#c8ff3d] px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="font-display text-4xl font-black leading-[.9] md:text-5xl">Want one for your brand?</h2>
          <a href={`mailto:${site.email}?subject=UGC%20video`} className="btn-primary mt-8">Email me ↗</a>
          <p className="mt-4">{site.email}</p>
        </div>
      </section>
    </div>
  );
}
