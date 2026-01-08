import React from 'react';
import './Card.css';

interface CardProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ title, description, children, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <div className="card__header">
        <h3 className="card__title">{title}</h3>
        {description && <p className="card__description">{description}</p>}
      </div>
      {children && <div className="card__content">{children}</div>}
    </div>
  );
};
