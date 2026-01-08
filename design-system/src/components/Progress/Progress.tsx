import React from 'react';
import './Progress.css';

interface ProgressProps {
  value: number;
  max?: number;
  variant?: 'primary' | 'success' | 'warning' | 'danger';
  showLabel?: boolean;
  animated?: boolean;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  variant = 'primary',
  showLabel = false,
  animated = false,
}) => {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className="progress-wrapper">
      <div className={`progress ${animated ? 'progress--animated' : ''}`}>
        <div
          className={`progress__bar progress__bar--${variant}`}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        >
          {showLabel && <span className="progress__label">{Math.round(percentage)}%</span>}
        </div>
      </div>
    </div>
  );
};
