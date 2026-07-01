import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronDown, LayoutGrid } from 'lucide-react';
import { categories } from '../data/products';

interface SidebarProps {
  isOpen: boolean;
  onLinkClick?: () => void;
}

export default function Sidebar({ isOpen, onLinkClick }: SidebarProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpanded((cur) => (cur === id ? null : id));
  };

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
      <div className="sidebar__header">
        <LayoutGrid size={16} strokeWidth={2.25} />
        <span>Shop by Category</span>
      </div>
      <nav className="sidebar__nav" aria-label="Product categories">
        <ul className="sidebar__list">
          {categories.map((cat) => (
            <li key={cat.id} className="sidebar__item">
              <div className="sidebar__row">
                <NavLink
                  to={`/category/${cat.slug}`}
                  className={({ isActive }) =>
                    `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                  }
                  onClick={onLinkClick}
                >
                  {cat.name}
                </NavLink>
                <button
                  className={`sidebar__expand ${expanded === cat.id ? 'sidebar__expand--open' : ''}`}
                  onClick={() => toggleExpand(cat.id)}
                  aria-label={`Toggle ${cat.name} subcategories`}
                  aria-expanded={expanded === cat.id}
                >
                  <ChevronDown size={15} strokeWidth={2.25} />
                </button>
              </div>
              {expanded === cat.id && (
                <ul className="sidebar__sublist">
                  {cat.subcategories.map((sub) => (
                    <li key={sub.id}>
                      <NavLink
                        to={`/category/${cat.slug}/${sub.slug}`}
                        className={({ isActive }) =>
                          `sidebar__sublink ${isActive ? 'sidebar__sublink--active' : ''}`
                        }
                        onClick={onLinkClick}
                      >
                        {sub.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar__callout">
        <p className="sidebar__callout-title">Need a custom cut?</p>
        <p className="sidebar__callout-text">
          We fabricate rubber to your exact specification. Get in touch for a quote.
        </p>
        <NavLink to="/contact" className="sidebar__callout-btn" onClick={onLinkClick}>
          Request a Quote
        </NavLink>
      </div>
    </aside>
  );
}
