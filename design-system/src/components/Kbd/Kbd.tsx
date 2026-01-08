import React from 'react';
import './Kbd.css';

interface KbdProps {
  children: React.ReactNode;
}

export const Kbd: React.FC<KbdProps> = ({ children }) => {
  return <kbd className="kbd">{children}</kbd>;
};
