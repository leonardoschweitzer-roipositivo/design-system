import React from 'react';
import './Tag.css';

interface TagProps {
  label: string;
  onRemove?: () => void;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  size?: 'small' | 'medium';
}

export const Tag: React.FC<TagProps> = ({
  label,
  onRemove,
  variant = 'default',
  size = 'medium',
}) => {
  return (
    <div className={`tag tag--${variant} tag--${size}`}>
      <span className="tag__label">{label}</span>
      {onRemove && (
        <button
          className="tag__remove"
          onClick={onRemove}
          aria-label={`Remove ${label}`}
        >
          ×
        </button>
      )}
    </div>
  );
};
