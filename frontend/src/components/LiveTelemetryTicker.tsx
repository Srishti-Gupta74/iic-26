'use client';

import React, { useState, useEffect } from 'react';
import { DecryptedText } from '@/components/reactbits/DecryptedText';
import { GlassBadge } from '@/components/reactbits/GlassBadge';

const TICKER_ITEMS = [
  { label: 'INSAT-3D Imager', status: 'Active (30m cycle)', val: 'AOD 550nm: 0.42', color: 'cyan' as const },
  { label: 'Sentinel-5P TROPOMI', status: 'Orbit Pass #3281', val: 'HCHO: 5.8×10¹⁵ mol/cm²', color: 'indigo' as const },
  { label: 'Delhi CAAQMS', status: 'Severe Alert', val: 'AQI 376 (PM2.5: 245 µg/m³)', color: 'coral' as const },
  { label: 'Punjab Stubble Fires', status: '741 Active FRP', val: 'VIIRS Detection: High', color: 'amber' as const },
  { label: 'ERA5 Wind Vector', status: 'NW → SE Alignment', val: 'Speed: 4.8 m/s', color: 'cyan' as const },
  { label: 'Model Validation', status: '161 CPCB Stations', val: 'Random-CV R²: 0.71', color: 'emerald' as const },
];

export function LiveTelemetryTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const current = TICKER_ITEMS[index];

  return (
    <div className="ticker-banner" style={{ marginBottom: '1.75rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
        <div className="pulse-dot" />
        <span className="label" style={{ color: 'var(--accent)', fontSize: '0.68rem' }}>
          LIVE TELEMETRY
        </span>
      </div>

      <div style={{ flex: 1, overflow: 'hidden' }}>
        <div
          key={index}
          className="ticker-item"
          style={{
            animation: 'fadeInSlide 0.5s ease-out',
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
          }}
        >
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--text-1)', fontSize: '0.92rem' }}>
            {current.label}
          </span>
          <GlassBadge variant={current.color} pulse={index === 2}>
            {current.status}
          </GlassBadge>
          <span className="mono" style={{ color: 'var(--text-2)', fontSize: '0.82rem' }}>
            <DecryptedText text={current.val} speed={25} animateOn="mount" key={`dec-${index}`} />
          </span>
        </div>
      </div>

      <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)', flexShrink: 0, fontWeight: 600 }}>
        STREAM [{index + 1}/{TICKER_ITEMS.length}]
      </div>

      <style jsx>{`
        @keyframes fadeInSlide {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
