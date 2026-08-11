'use client';

import React from 'react';

interface GlassBadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'emerald' | 'amber' | 'coral' | 'indigo' | 'neutral';
  pulse?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export function GlassBadge({
  children,
  variant = 'cyan',
  pulse = false,
  className = '',
  style,
  onClick,
}: GlassBadgeProps) {
  const styles: Record<string, { bg: string; color: string; border: string; glow: string }> = {
    cyan: {
      bg: 'rgba(124, 58, 237, 0.12)',
      color: '#7c3aed',
      border: 'rgba(124, 58, 237, 0.35)',
      glow: '0 0 12px rgba(124, 58, 237, 0.2)',
    },
    emerald: {
      bg: 'rgba(56, 189, 248, 0.12)',
      color: '#38bdf8',
      border: 'rgba(56, 189, 248, 0.35)',
      glow: '0 0 12px rgba(56, 189, 248, 0.2)',
    },
    amber: {
      bg: 'rgba(167, 139, 250, 0.14)',
      color: '#a78bfa',
      border: 'rgba(167, 139, 250, 0.35)',
      glow: '0 0 12px rgba(167, 139, 250, 0.2)',
    },
    coral: {
      bg: 'rgba(99, 102, 241, 0.14)',
      color: '#6366f1',
      border: 'rgba(99, 102, 241, 0.35)',
      glow: '0 0 12px rgba(99, 102, 241, 0.2)',
    },
    indigo: {
      bg: 'rgba(99, 102, 241, 0.14)',
      color: '#818cf8',
      border: 'rgba(99, 102, 241, 0.35)',
      glow: '0 0 12px rgba(99, 102, 241, 0.2)',
    },
    neutral: {
      bg: 'rgba(255, 255, 255, 0.08)',
      color: 'var(--text-1)',
      border: 'rgba(255, 255, 255, 0.18)',
      glow: '0 0 10px rgba(255, 255, 255, 0.05)',
    },
  };

  const current = styles[variant] || styles.cyan;

  return (
    <span
      onClick={onClick}
      className={`glass-badge ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        padding: '0.35rem 0.85rem',
        borderRadius: '999px',
        background: current.bg,
        color: current.color,
        border: `1px solid ${current.border}`,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.68rem',
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        boxShadow: current.glow,
        transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
        cursor: onClick ? 'pointer' : 'default',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {pulse && (
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: current.color,
            boxShadow: `0 0 8px ${current.color}`,
            animation: 'glass-pulse 1.8s ease-in-out infinite',
          }}
        />
      )}
      {children}

      <style jsx global>{`
        @keyframes glass-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.3); }
        }
        .glass-badge:hover {
          transform: translateY(-1px);
          filter: brightness(1.15);
        }
      `}</style>
    </span>
  );
}
