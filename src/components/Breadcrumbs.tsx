import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface Crumb {
  label: string;
  to?: string;
}

export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/" className="breadcrumbs__home">
        <Home size={14} strokeWidth={2} />
      </Link>
      {crumbs.map((c, idx) => (
        <span key={idx} className="breadcrumbs__segment">
          <ChevronRight size={13} strokeWidth={2} className="breadcrumbs__sep" />
          {c.to ? (
            <Link to={c.to} className="breadcrumbs__link">
              {c.label}
            </Link>
          ) : (
            <span className="breadcrumbs__current">{c.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
