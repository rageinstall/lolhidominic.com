import type { ReactNode } from "react";

// Wraps a card in a link to the original post. With no href it renders a plain box.
export default function PostLink({ href, label = "View post", className = "", children }: { href?: string; label?: string; className?: string; children: ReactNode }) {
  if (!href) return <div className={className}>{children}</div>;
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`group block transition-colors hover:bg-pink/25 ${className}`}>
      {children}
      <span className="mt-5 inline-block text-sm font-bold text-blue group-hover:underline">{label} ↗<span className="sr-only"> (opens Instagram)</span></span>
    </a>
  );
}
