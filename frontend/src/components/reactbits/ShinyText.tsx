'use client';

import React from 'react';

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function ShinyText({
  text,
  disabled = false,
  speed = 5,
  className = '',
  style,
}: ShinyTextProps) {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={`shiny-text ${disabled ? 'disabled' : ''} ${className}`}
      style={{
        backgroundImage: 'linear-gradient(120deg, rgba(30, 41, 59, 1) 0%, rgba(168, 85, 247, 1) 50%, rgba(30, 41, 59, 1) 100%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        display: 'inline-block',
        animation: disabled ? 'none' : `shiny-text-shine ${animationDuration} linear infinite`,
        ...style,
      }}
    >
      {text}
      <style jsx global>{`
        @keyframes shiny-text-shine {
          0% { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
      `}</style>
    </span>
  );
}
