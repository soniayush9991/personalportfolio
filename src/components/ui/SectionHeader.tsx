import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function SectionHeader({ title, description, action }: { title: string; description?: string; action?: { to: string; label: string } }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <div className="max-w-2xl">
        <h2 className="text-h2">{title}</h2>
        {description && <p className="mt-3 text-lead text-ink-soft">{description}</p>}
      </div>
      {action && (
        <Link to={action.to} className="link-arrow">
          {action.label} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
