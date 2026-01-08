import React from 'react';
import './Spinner.css';

interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  color?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'medium',
  color = '#007bff',
}) => {
  return (
    <div
      className={`spinner spinner--${size}`}
      style={{ borderTopColor: color }}
      role="status"
      aria-label="Loading"
    />
  );
};
