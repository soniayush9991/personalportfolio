import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="hero-wash">
      <div className="container-page py-28 text-center sm:py-40">
        <p className="tag">404</p>
        <h1 className="mt-5 text-h1">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-lead text-ink-soft">The page may have moved. The work is still here.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">Go home</Link>
          <Link to="/case-studies" className="btn btn-secondary">Browse case studies</Link>
        </div>
      </div>
    </section>
  );
}
