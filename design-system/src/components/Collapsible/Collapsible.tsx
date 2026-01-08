import React, { useState } from 'react';
import './Collapsible.css';

interface CollapsibleProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const Collapsible: React.FC<CollapsibleProps> = ({
  title,
  children,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="collapsible">
      <button
        className="collapsible__trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className={`collapsible__icon ${isOpen ? 'collapsible__icon--open' : ''}`}>
          ▶
        </span>
        <span className="collapsible__title">{title}</span>
      </button>
      {isOpen && <div className="collapsible__content">{children}</div>}
    </div>
  );
};
