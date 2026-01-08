import React, { useState } from 'react';
import './Accordion.css';

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
}) => {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newExpanded = new Set(expanded);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      if (!allowMultiple) {
        newExpanded.clear();
      }
      newExpanded.add(id);
    }
    setExpanded(newExpanded);
  };

  return (
    <div className="accordion">
      {items.map((item) => (
        <div key={item.id} className="accordion__item">
          <button
            className="accordion__trigger"
            onClick={() => toggleItem(item.id)}
            aria-expanded={expanded.has(item.id)}
          >
            <span className="accordion__title">{item.title}</span>
            <span className={`accordion__icon ${expanded.has(item.id) ? 'accordion__icon--open' : ''}`}>
              ▼
            </span>
          </button>
          {expanded.has(item.id) && (
            <div className="accordion__content">{item.content}</div>
          )}
        </div>
      ))}
    </div>
  );
};
