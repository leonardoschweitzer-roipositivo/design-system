import React from 'react';
import './Label.css';

interface LabelProps {
  htmlFor?: string;
  children: React.ReactNode;
  required?: boolean;
}

export const Label: React.FC<LabelProps> = ({ htmlFor, children, required }) => {
  return (
    <label htmlFor={htmlFor} className="label">
      {children}
      {required && <span className="label__required">*</span>}
    </label>
  );
};
