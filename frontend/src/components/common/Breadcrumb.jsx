import { Link } from 'react-router-dom';
import { IconChevronRight } from './Icons';

/**
 * Accessible breadcrumb navigation component.
 * items: Array<{ label: string, to?: string }>
 */
export default function Breadcrumb({ items = [] }) {
  if (!items.length) return null;

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="breadcrumb-item">
              {isLast || !item.to ? (
                <span className="breadcrumb-current" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className="breadcrumb-link">
                  {item.label}
                </Link>
              )}
              {!isLast && <IconChevronRight size={14} className="breadcrumb-sep" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
