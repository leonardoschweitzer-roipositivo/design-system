import React from 'react';
import './Avatar.css';

interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'circular' | 'rounded';
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  initials,
  size = 'medium',
  variant = 'circular',
}) => {
  return (
    <div className={`avatar avatar--${size} avatar--${variant}`}>
      {src ? (
        <img src={src} alt={alt} className="avatar__image" />
      ) : (
        <span className="avatar__initials">{initials}</span>
      )}
    </div>
  );
};
