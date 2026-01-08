import React from 'react';
import './Textarea.css';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className = '', ...props }, ref) => {
    return (
      <div className="textarea-wrapper">
        {label && <label className="textarea__label">{label}</label>}
        <textarea
          ref={ref}
          className={`textarea ${error ? 'textarea--error' : ''} ${className}`}
          {...props}
        />
        {error && <span className="textarea__error">{error}</span>}
        {helperText && !error && <span className="textarea__helper">{helperText}</span>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
