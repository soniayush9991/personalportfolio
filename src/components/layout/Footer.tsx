import { Download, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { nav, site } from "@/data/site";

export default function Footer() {
  const social = [
    { label: "Email", href: `mailto:${site.email}`, Icon: Mail },
    { label: "LinkedIn (opens in a new tab)", href: site.linkedin, Icon: Linkedin, external: true },
    { label: "Download resume (PDF)", href: site.resume, Icon: Download, download: true },
  ];
  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="text-2xl font-extrabold text-white">{site.wordmark}</p>
          <p className="mt-3 text-sm leading-relaxed">{site.shortIntro}</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-bold text-white">Explore</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 md:grid-cols-1">
            {[...nav, { to: "/contact", label: "Get in Touch" }].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="inline-flex min-h-[2.5rem] items-center text-sm hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-bold text-white">Connect</p>
          <a href={`mailto:${site.email}`} className="mt-1 inline-flex min-h-[2.75rem] items-center break-all text-sm hover:text-white">
            {site.email}
          </a>
          <ul className="mt-2 flex gap-3">
            {social.map(({ label, href, Icon, external, download }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(download ? { download: "Ayush-Soni-Resume.pdf" } : {})}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 hover:border-white/40 hover:text-white"
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs text-slate-400">© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
