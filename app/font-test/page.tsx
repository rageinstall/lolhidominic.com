import type { Metadata } from "next";
import { Archivo, Archivo_Black, Bricolage_Grotesque, Hanken_Grotesk, Source_Sans_3, Source_Serif_4 } from "next/font/google";

export const metadata: Metadata = { title: "Font options", robots: { index: false, follow: false } };

const archivo = Archivo({ subsets: ["latin"], display: "swap" });
const archivoBlack = Archivo_Black({ subsets: ["latin"], weight: "400", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], display: "swap" });
const sans = Source_Sans_3({ subsets: ["latin"], display: "swap" });

const options = [
  { n: "Now", name: "Syne + DM Sans", note: "What the site uses today.", head: "var(--font-display)", body: "var(--font-sans)", weight: 700, spacing: "-0.055em" },
  { n: "1", name: "Archivo", note: "The same font T-Time Media uses.", head: archivoBlack.style.fontFamily, body: archivo.style.fontFamily, weight: 400, spacing: "-0.045em" },
  { n: "2", name: "Bricolage Grotesque", note: "Bold and a little quirky.", head: bricolage.style.fontFamily, body: bricolage.style.fontFamily, weight: 800, spacing: "-0.045em" },
  { n: "3", name: "Hanken Grotesk", note: "Clean and quiet. Your photos do the talking.", head: hanken.style.fontFamily, body: hanken.style.fontFamily, weight: 800, spacing: "-0.05em" },
  { n: "4", name: "Source Serif + Source Sans", note: "Magazine feel. Leans into the storyteller side.", head: serif.style.fontFamily, body: sans.style.fontFamily, weight: 800, spacing: "-0.035em" },
];

export default function FontTest() {
  return (
    <div className="bg-bg text-ink">
      {options.map((o) => {
        const h = { fontFamily: o.head, fontWeight: o.weight, letterSpacing: o.spacing };
        return (
          <section key={o.n} style={{ fontFamily: o.body }} className="border-b-[1.5px] border-ink">
            <div className="mx-auto max-w-[1100px] px-5 py-14 md:px-10 md:py-20">
              <p className="mb-8 text-sm font-semibold"><span className="mr-2 inline-block rounded-full border-[1.5px] border-ink bg-[#c8ff3d] px-3 py-1">{o.n === "Now" ? "Now" : `Option ${o.n}`}</span>{o.name}. <span className="font-normal text-ink-muted">{o.note}</span></p>
              <p style={h} className="text-[clamp(4rem,14vw,9rem)] leading-[.86]">hi, i’m<br /><span className="text-blue">dominic.</span></p>
              <p className="mt-6 max-w-xl text-xl leading-relaxed">I make videos and tell stories that make people feel less alone.</p>
              <span className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-bold text-white">Work with me ↗</span>
              <p style={h} className="mt-12 text-3xl leading-[1.02] md:text-5xl">We weren’t the decoration. We were the point.</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">I flew to Portland for Pride, but I didn’t stop at the event. I wanted to show the people and places that made the trip.</p>
              <div className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-2"><span style={h} className="text-5xl">175K+</span><span className="text-sm">Instagram followers</span><span style={h} className="text-2xl">Dominic Pérignon</span></div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
