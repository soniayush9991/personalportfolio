import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Ridge from "./Ridge";

export default function CTASection({ title = "Let's Build Something Impactful Together.", body = "Open to product roles, AI projects and collaborations." }: { title?: string; body?: string }) {
  return (
    <section className="container-page pb-16 sm:pb-24">
      <div className="orbs orbs-dark relative overflow-hidden rounded-3xl bg-ink px-4 pb-24 pt-10 sm:px-12 sm:pb-32 sm:pt-16">
        <Ridge tone="dark" className="h-24 sm:h-36" />
        <div className="glass-frozen-dark relative mx-auto max-w-3xl rounded-2xl px-6 py-10 text-center text-white sm:px-12 sm:py-14">
          <h2 className="mx-auto max-w-2xl text-h2">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">{body}</p>
          <Link to="/contact" className="btn btn-primary mt-8">
            Get in Touch <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
