import React from 'react';
import './Typography.css';

interface TypographyProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption';
  children: React.ReactNode;
  className?: string;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  children,
  className = '',
}) => {
  const baseClass = `typography typography--${variant}`;
  return <div className={`${baseClass} ${className}`}>{children}</div>;
};

export const Heading: React.FC<{ level: 1 | 2 | 3 | 4 | 5 | 6; children: React.ReactNode }> = ({ level, children }) => {
  const variant = `h${level}` as any;
  return <Typography variant={variant}>{children}</Typography>;
};

export const Body: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Typography variant="body">{children}</Typography>
);

export const Caption: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Typography variant="caption">{children}</Typography>
);
