import React from 'react';
import './Breadcrumb.css';

interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
  isActive?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb__list">
        {items.map((item, index) => (
          <li key={index} className="breadcrumb__item">
            {item.href || item.onClick ? (
              <a
                href={item.href}
                onClick={(e) => {
                  if (item.onClick) {
                    e.preventDefault();
                    item.onClick();
                  }
                }}
                className={`breadcrumb__link ${item.isActive ? 'breadcrumb__link--active' : ''}`}
              >
                {item.label}
              </a>
            ) : (
              <span className={`breadcrumb__text ${item.isActive ? 'breadcrumb__text--active' : ''}`}>
                {item.label}
              </span>
            )}
            {index < items.length - 1 && <span className="breadcrumb__separator">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
};
