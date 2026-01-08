import React from 'react';
import './Checkbox.css';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  id?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, id, className = '', ...props }, ref) => {
    const inputId = id || `checkbox-${Math.random()}`;
    
    return (
      <div className="checkbox-wrapper">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className={`checkbox ${className}`}
          {...props}
        />
        {label && (
          <label htmlFor={inputId} className="checkbox__label">
            {label}
          </label>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
