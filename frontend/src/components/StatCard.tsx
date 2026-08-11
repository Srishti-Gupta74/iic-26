'use client';

import { useEffect, useRef, useState } from 'react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  accentColor?: string;
  animate?: boolean;
}

export function StatCard({ label, value, sub, accentColor = 'var(--accent)', animate = true }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(animate && typeof value === 'number' ? 0 : value);
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    if (!animate || typeof value !== 'number' || animated.current) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated.current) return;
        animated.current = true;
        observer.disconnect();

        const start = performance.now();
        const duration = 1200;
        const numValue = value as number;
        const isFloat = numValue % 1 !== 0;

        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = numValue * eased;
          setDisplayValue(isFloat ? +current.toFixed(1) : Math.round(current));
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, animate]);

  return (
    <div ref={ref}>
      <SpotlightCard
        className="stat-card"
        spotlightColor={`${accentColor}22`}
        borderColor={`${accentColor}66`}
        style={{ padding: '1.25rem 1.5rem' }}
      >
        <div className="stat-label">{label}</div>
        <div className="stat-value" style={{ color: accentColor }}>
          {typeof displayValue === 'number' ? displayValue.toLocaleString() : displayValue}
        </div>
        {sub && <div className="stat-sub">{sub}</div>}
      </SpotlightCard>
    </div>
  );
}

export function getAqiColor(aqi: number): string {
  if (aqi <= 50) return 'var(--aqi-good)';
  if (aqi <= 100) return 'var(--aqi-satisfactory)';
  if (aqi <= 200) return 'var(--aqi-moderate)';
  if (aqi <= 300) return 'var(--aqi-poor)';
  if (aqi <= 400) return 'var(--aqi-verypoor)';
  return 'var(--aqi-severe)';
}

export function getAqiLabel(aqi: number): string {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 200) return 'Moderate';
  if (aqi <= 300) return 'Poor';
  if (aqi <= 400) return 'Very Poor';
  return 'Severe';
}

interface AqiLegendProps {
  compact?: boolean;
}

export function AqiLegend({ compact }: AqiLegendProps) {
  const stops = [
    { label: 'Good', color: 'var(--aqi-good)', range: '0–50' },
    { label: 'Satisfactory', color: 'var(--aqi-satisfactory)', range: '51–100' },
    { label: 'Moderate', color: 'var(--aqi-moderate)', range: '101–200' },
    { label: 'Poor', color: 'var(--aqi-poor)', range: '201–300' },
    { label: 'Very Poor', color: 'var(--aqi-verypoor)', range: '301–400' },
    { label: 'Severe', color: 'var(--aqi-severe)', range: '401–500' },
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: compact ? '0.5rem 1rem' : '0.75rem 1.25rem' }}>
      {stops.map((s) => (
        <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{
            width: compact ? '10px' : '12px',
            height: compact ? '10px' : '12px',
            borderRadius: '4px',
            background: s.color,
            display: 'block',
            boxShadow: `0 0 8px ${s.color}66`,
          }} />
          <span className="mono" style={{
            fontSize: compact ? '0.62rem' : '0.72rem',
            color: 'var(--text-2)',
            fontWeight: 500,
          }}>
            {s.label} {!compact && `(${s.range})`}
          </span>
        </div>
      ))}
    </div>
  );
}
