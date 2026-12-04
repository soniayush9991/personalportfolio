import { Check, Copy, Download, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import ExternalLink from "@/components/ui/ExternalLink";
import Ridge from "@/components/ui/Ridge";
import { site } from "@/data/site";

export default function Contact() {
  const [copy, setCopy] = useState<"idle" | "done" | "failed">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopy("done");
    } catch {
      setCopy("failed");
    }
    window.setTimeout(() => setCopy("idle"), 4000);
  };

  return (
    <section className="hero-wash orbs relative overflow-hidden">
      <Ridge className="h-32 sm:h-48" />
      <div className="container-page relative max-w-5xl pb-32 pt-14 sm:pb-52 sm:pt-20">
        <p className="tag">Get in Touch</p>
        <h1 className="mt-5 max-w-2xl text-h1">
          Let's build something <span className="text-primary">impactful</span>
        </h1>
        <p className="mt-5 max-w-xl text-lead text-ink-soft">Have a product problem, an AI idea or a role in mind? Email is the quickest way to reach me.</p>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          <li className="card flex min-w-0 flex-col p-6">
            <Mail size={26} aria-hidden="true" className="text-primary" />
            <h2 className="mt-4 text-lg font-bold">Email</h2>
            <p className="mt-1 break-all text-sm text-ink-soft">{site.email}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("Collaboration")}`} className="btn btn-primary">
                Write an email
              </a>
              <button type="button" onClick={copyEmail} className="btn btn-secondary">
                {copy === "done" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                {copy === "done" ? "Copied" : "Copy"}
              </button>
            </div>
            <p role="status" className="text-xs text-ink-soft">
              {copy === "done" && <span className="sr-only">Email address copied</span>}
              {copy === "failed" && <span className="mt-2 block">Copying is blocked here. Select the address above instead.</span>}
            </p>
          </li>
          <li className="card flex flex-col p-6">
            <Linkedin size={26} aria-hidden="true" className="text-primary" />
            <h2 className="mt-4 text-lg font-bold">LinkedIn</h2>
            <p className="mt-1 text-sm text-ink-soft">Connect, or see what I'm working on.</p>
            <div className="mt-auto pt-5">
              <ExternalLink href={site.linkedin} label="Open LinkedIn" className="btn btn-secondary" />
            </div>
          </li>
          <li className="card flex flex-col p-6">
            <Download size={26} aria-hidden="true" className="text-primary" />
            <h2 className="mt-4 text-lg font-bold">Resume</h2>
            <p className="mt-1 text-sm text-ink-soft">Experience and education on one page (PDF).</p>
            <div className="mt-auto pt-5">
              <a href={site.resume} download="Ayush-Soni-Resume.pdf" className="btn btn-secondary">
                Download resume
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
