import React from 'react';
import './Badge.css';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  size?: 'small' | 'medium';
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'primary',
  size = 'medium',
}) => {
  return (
    <span className={`badge badge--${variant} badge--${size}`}>
      {label}
    </span>
  );
};
