import { ArrowUpRight } from "lucide-react";

export default function ExternalLink({ href, label, className = "link-arrow", context }: { href: string; label: string; className?: string; context?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
      <ArrowUpRight size={17} aria-hidden="true" />
      <span className="sr-only">{context ? ` for ${context}` : ""} (opens in a new tab)</span>
    </a>
  );
}
