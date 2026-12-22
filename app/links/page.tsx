import type { Metadata } from "next";
import { site } from "@/lib/site";

const description = "Trans man, creator and storyteller in Los Angeles. Chatting, IRL streams and games.";
export const metadata: Metadata = {
  title: "Links",
  description,
  openGraph: { title: "lolhidominic links", description, url: `${site.url}/links`, type: "website" },
  alternates: { canonical: "/links" },
};

type Item = { name: string; note: string; href: string; tag?: string; tone?: string };
const top: Item[] = [
  { name: "Watch on Twitch", note: "Twitch Partner. Come say hi.", href: "https://www.twitch.tv/lolhidominic", tag: "New partner", tone: "bg-[#c8ff3d]" },
  { name: "Add me on Snapchat", note: "Behind the scenes, day-to-day", href: "https://snapchat.com/t/DaGedjjf", tone: "bg-[#FFFC00]" },
  { name: "Send me a gift", note: "My Throne wishlist", href: "https://throne.com/lolhidominic", tone: "bg-pink" },
];
const groups: { title: string; items: Item[] }[] = [
  { title: "Socials", items: [
    { name: "Instagram", note: "@lolhidominic", href: "https://www.instagram.com/lolhidominic" },
    { name: "TikTok", note: "@lolhidominic", href: "https://www.tiktok.com/@lolhidominic" },
    { name: "YouTube", note: "@lolhidominic", href: "https://www.youtube.com/@lolhidominic" },
    { name: "Facebook", note: "@lolhiidominic", href: "https://www.facebook.com/lolhiidominic" },
  ] },
  { title: "My app", items: [{ name: "Prism", note: "Your journey. Your way. An iOS app by T-Time Media.", href: "https://www.ttimemedia.org/prism" }] },
  { title: "Work with me", items: [
    { name: "Brand work", note: "Campaigns and partnerships", href: "/work-with-me" },
    { name: "UGC videos", note: "Short vertical videos for brands", href: "/ugc" },
    { name: "Photography", note: "Hotels, food and events", href: "/photography" },
    { name: "T-Time Media", note: "My media company", href: "https://www.ttimemedia.org" },
  ] },
];

function Row({ name, note, href, tag, tone = "bg-surface" }: Item) {
  const out = href.startsWith("http");
  return (
    <a href={href} {...(out ? { target: "_blank", rel: "noreferrer" } : {})} className={`flex items-center justify-between gap-4 rounded-[20px] border-[1.5px] border-ink px-5 py-4 transition hover:-translate-y-0.5 ${tone}`}>
      <span className="min-w-0"><span className="block font-display text-xl font-bold leading-tight">{name}</span><span className="block text-sm">{note}</span></span>
      <span className="flex shrink-0 items-center gap-3">{tag ? <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">{tag}</span> : null}<span aria-hidden="true" className="text-xl">{out ? "↗" : "→"}</span></span>
    </a>
  );
}

export default function LinksPage() {
  return (
    <div className="mx-auto max-w-[480px] px-5 pb-20 pt-12 text-ink">
      <h1 className="text-center font-display text-5xl font-black tracking-[-.05em]">lolhi<span className="text-blue">dominic</span></h1>
      <p className="mx-auto mt-4 max-w-[34ch] text-center">{description}</p>
      <div className="mt-8 flex flex-col gap-3">{top.map((i) => <Row key={i.name} {...i} />)}</div>
      {groups.map((g) => (
        <section key={g.title} className="mt-9">
          <h2 className="mb-3 text-lg">{g.title}</h2>
          <div className="flex flex-col gap-3">{g.items.map((i) => <Row key={i.name} {...i} />)}</div>
        </section>
      ))}
      <p className="mt-10 text-center text-sm">Brand and business: <a href={`mailto:${site.email}`} className="font-bold text-blue underline">{site.email}</a></p>
    </div>
  );
}
