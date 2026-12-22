import type { ReactNode } from "react";
import Image from "next/image";

type Props = { href?: string; label?: string; className?: string; image?: string; imageAlt?: string; children: ReactNode };

// Wraps a card in a link to the original post, with an optional cover. With no href it renders a plain box.
export default function PostLink({ href, label = "View post", className = "", image, imageAlt = "", children }: Props) {
  const cover = image ? (
    <span className="relative mb-7 block aspect-[3/4] overflow-hidden rounded-[20px] border-[1.5px] border-ink bg-surface2">
      <Image src={image} alt={imageAlt} fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
    </span>
  ) : null;
  if (!href) return <div className={className}>{cover}{children}</div>;
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`group block transition-colors hover:bg-pink/25 ${className}`}>
      {cover}
      {children}
      <span className="mt-5 inline-block text-sm font-bold text-blue group-hover:underline">{label} ↗<span className="sr-only"> (opens Instagram)</span></span>
    </a>
  );
}
