import { Download, GraduationCap, MapPin } from "lucide-react";
import CTASection from "@/components/ui/CTASection";
import Picture from "@/components/ui/Picture";
import Reveal from "@/components/ui/Reveal";
import Ridge from "@/components/ui/Ridge";
import SectionHeader from "@/components/ui/SectionHeader";
import { Tags } from "@/components/ui/Status";
import { earlier, education, experience, interests, recognition, skills } from "@/data/experience";
import { site } from "@/data/site";

export default function About() {
  return (
    <>
      <section className="hero-wash orbs relative overflow-hidden">
        <Ridge className="h-20 opacity-70 sm:h-28 lg:h-36 lg:!w-[55%] lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]" />
        <div className="container-page relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="min-w-0">
            <p className="tag">About</p>
            <h1 className="mt-5 text-h1">
              I turn complex problems into <span className="text-primary">working products</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lead text-ink-soft">
              I'm {site.name}, an AI Generalist and Product Manager with experience across product development, management consulting, technology-enabled public systems and AI-powered solutions.
            </p>
            <ul className="mt-6 space-y-2.5 text-[0.9375rem] font-medium">
              <li className="flex items-start gap-3">
                <GraduationCap size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                {education.degree}, {education.school} ({education.period})
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={20} aria-hidden="true" className="shrink-0 text-primary" /> {site.location}
              </li>
            </ul>
            <a href={site.resume} download="Ayush-Soni-Resume.pdf" className="btn btn-secondary mt-8">
              <Download size={18} aria-hidden="true" /> Download resume (PDF)
            </a>
          </div>
          <div className="mx-auto w-full max-w-xs rounded-[2rem] border border-white bg-white/60 p-2 shadow-card lg:max-w-sm">
            <Picture name="portrait" alt={`${site.name}, smiling, wearing glasses and a black jacket`} sizes="(min-width: 1024px) 360px, 300px" priority className="aspect-square w-full rounded-[1.6rem] object-cover" />
          </div>
        </div>
      </section>

      <section className="section container-page">
        <SectionHeader title="Experience" />
        <ol>
          {experience.map((job) => (
            <li key={job.company + job.period} className="grid gap-4 border-t border-line py-9 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-10">
              <div>
                <h3 className="text-xl font-bold">{job.company}</h3>
                <p className="mt-1 font-semibold text-primary-hover">{job.role}</p>
                <p className="mt-2 text-sm text-ink-soft">
                  {job.period}
                  {job.location && <><br />{job.location}</>}
                </p>
              </div>
              <ul className="max-w-3xl list-disc space-y-2.5 pl-5 text-ink-soft marker:text-primary">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <h3 className="mb-5 mt-6 text-lg font-bold">Earlier experience & initiatives</h3>
        <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {earlier.map((e) => (
            <li key={e.title} className="border-l-2 border-pale pl-4">
              <p className="font-semibold">{e.title}</p>
              <p className="text-sm text-ink-soft">{e.period}</p>
              <p className="mt-1 text-sm text-ink-soft">{e.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface-alt">
        <div className="section container-page">
          <SectionHeader title="Skills" />
          <Reveal>
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {skills.map((s) => (
                <li key={s.group} className="card p-6">
                  <h3 className="mb-4 font-bold">{s.group}</h3>
                  <Tags label={s.group} items={s.items} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section container-page grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 text-h3">Recognition & learning</h2>
          <ul className="list-disc space-y-3 pl-5 text-ink-soft marker:text-primary">
            {recognition.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-6 text-h3">Interests</h2>
          <Tags label="Interests" items={interests} />
        </div>
      </section>
      <CTASection />
    </>
  );
}
