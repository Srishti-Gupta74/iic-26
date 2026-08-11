'use client';

import React, { useRef, useState, MouseEvent } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  borderColor?: string;
  mode?: 'glass' | 'solid';
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(0, 245, 212, 0.15)',
  borderColor = 'rgba(0, 245, 212, 0.35)',
  mode = 'glass',
  style,
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || isFocused) return;

    const div = divRef.current;
    const rect = div.getBoundingClientRect();

    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`reactbits-spotlight-card ${mode === 'glass' ? 'glass-panel' : ''} ${className}`}
      style={{
        position: 'relative',
        borderRadius: '20px',
        border: '1px solid var(--glass-border, rgba(255, 255, 255, 0.12))',
        background: mode === 'glass' ? 'var(--bg-card, rgba(255, 255, 255, 0.85))' : 'var(--bg-surface)',
        backdropFilter: mode === 'glass' ? 'blur(20px) saturate(180%)' : 'none',
        WebkitBackdropFilter: mode === 'glass' ? 'blur(20px) saturate(180%)' : 'none',
        boxShadow: 'inset 0 1px 1px 0 rgba(100, 116, 139, 0.1), 0 8px 32px rgba(0, 0, 0, 0.08)',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease',
        ...style,
      }}
      {...props}
    >
      {/* Specular Spotlight Glow */}
      <div
        style={{
          pointerEvents: 'none',
          position: 'absolute',
          inset: 0,
          opacity,
          transition: 'opacity 0.3s ease',
          // background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
          zIndex: 1,
        }}
      />

      {/* Dynamic Border Reflection */}
      <div
        style={{
          pointerEvents: 'none',
          position: 'absolute',
          inset: -1,
          borderRadius: 'inherit',
          padding: '1px',
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, ${borderColor}, transparent 40%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          opacity,
          transition: 'opacity 0.3s ease',
          zIndex: 2,
        }}
      />

      {/* Inner Content */}
      <div style={{ position: 'relative', zIndex: 3 }}>
        {children}
      </div>
    </div>
  );
}
