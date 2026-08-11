'use client';

import React from 'react';

interface StarBorderProps {
  as?: React.ElementType;
  className?: string;
  color?: string;
  speed?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export function StarBorder({
  as: Component = 'div',
  className = '',
  color = '#7c3aed',
  speed = '6s',
  children,
  style,
  ...props
}: StarBorderProps) {
  return (
    <Component
      className={`star-border-container ${className}`}
      style={{
        position: 'relative',
        borderRadius: '20px',
        padding: '1px',
        overflow: 'hidden',
        ...style,
      }}
      {...props}
    >
      <div
        style={{
          position: 'absolute',
          width: '300%',
          height: '300%',
          opacity: 0.85,
          top: '-100%',
          left: '-100%',
          background: `radial-gradient(circle, ${color} 0%, transparent 65%)`,
          animation: `star-border-rotate ${speed} linear infinite`,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: 'relative',
          borderRadius: 'inherit',
          zIndex: 2,
          height: '100%',
          width: '100%',
        }}
      >
        {children}
      </div>

      <style jsx global>{`
        @keyframes star-border-rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </Component>
  );
}
