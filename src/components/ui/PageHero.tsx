import { Fragment, type ReactNode } from "react";
import Ridge from "./Ridge";

interface Props {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  aside?: ReactNode;
  children?: ReactNode;
  /** Start the highlighted phrase on its own line. */
  stacked?: boolean;
}

export default function PageHero({ eyebrow, title, highlight, description, aside, children, stacked }: Props) {
  return (
    <section className="hero-wash orbs relative overflow-hidden">
      <Ridge className="h-20 opacity-70 sm:h-28 lg:h-40 lg:!w-[60%] lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]" />
      <div className={`container-page relative grid items-center gap-10 py-14 sm:py-20 ${aside ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}>
        <div className="min-w-0">
          <p className="tag">{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-h1">
            {title}{" "}
            <span className={`text-primary ${stacked ? "block" : ""}`}>
              {highlight.split(" ").map((word, i) => (
                <Fragment key={word}>
                  {i > 0 && " "}
                  <span className="whitespace-nowrap">{word}</span>
                </Fragment>
              ))}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lead text-ink-soft">{description}</p>
          {children}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
    </section>
  );
}
