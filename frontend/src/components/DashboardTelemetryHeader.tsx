'use client';

import React from 'react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';

export function DashboardTelemetryHeader() {
  return (
    <SpotlightCard spotlightColor="rgba(99, 102, 241, 0.15)" borderColor="rgba(255, 255, 255, 0.1)">
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr', padding: '1.5rem', gap: '2rem', alignItems: 'center' }}>
        
        {/* Module 1: Main Status */}
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', borderRight: '1px solid rgba(255,255,255,0.08)', paddingRight: '1rem' }}>
          <div style={{ position: 'relative', width: '60px', height: '60px', flexShrink: 0 }}>
            {/* Glowing ring */}
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(245, 158, 11, 0.2)" strokeWidth="6" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="#f59e0b" strokeWidth="6" strokeDasharray="282" strokeDashoffset="100" style={{ filter: 'drop-shadow(0 0 8px #f59e0b)' }} />
            </svg>
            <div className="mono" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b', fontSize: '1.25rem', fontWeight: 700 }}>
              158
            </div>
          </div>
          <div>
            <div className="label" style={{ color: 'var(--text-3)', fontSize: '0.65rem', marginBottom: '0.2rem' }}>NATIONAL MEAN AQI</div>
            <div className="heading-sm" style={{ color: '#f59e0b', fontSize: '1rem' }}>MODERATE</div>
            <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)', marginTop: '0.3rem' }}>SYS.HEALTH: OPTIMAL</div>
          </div>
        </div>

        {/* Module 2: Worst Station */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderRight: '1px solid rgba(255,255,255,0.08)', paddingRight: '1rem' }}>
           <div className="label" style={{ color: 'var(--text-3)', fontSize: '0.65rem' }}>PEAK EXPOSURE ZONE</div>
           <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
              <span className="heading-md" style={{ color: '#ef4444' }}>DELHI</span>
              <span className="mono" style={{ color: '#ef4444', fontSize: '0.9rem' }}>376</span>
           </div>
           <div style={{ display: 'flex', gap: '3px', marginTop: '0.2rem' }}>
              {[...Array(12)].map((_, i) => (
                 <div key={i} style={{ height: '4px', flex: 1, background: i < 9 ? '#ef4444' : 'rgba(255,255,255,0.1)', boxShadow: i < 9 ? '0 0 5px #ef4444' : 'none' }} />
              ))}
           </div>
        </div>

        {/* Module 3: Network Status */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderRight: '1px solid rgba(255,255,255,0.08)', paddingRight: '1rem' }}>
           <div className="label" style={{ color: 'var(--text-3)', fontSize: '0.65rem' }}>GROUND TRUTH UPLINK</div>
           <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
              <span className="heading-md" style={{ color: '#a855f7' }}>161</span>
              <span className="mono" style={{ color: 'var(--text-3)', fontSize: '0.7rem' }}>NODES</span>
           </div>
           <div className="mono" style={{ color: '#a855f7', fontSize: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 6px #a855f7' }} />
              CPCB CAAQMS SYNCED
           </div>
        </div>

        {/* Module 4: Payload */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
           <div className="label" style={{ color: 'var(--text-3)', fontSize: '0.65rem' }}>MULTIVARIATE PAYLOAD</div>
           <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
              <span className="heading-md" style={{ color: '#10b981' }}>6</span>
              <span className="mono" style={{ color: 'var(--text-3)', fontSize: '0.7rem' }}>CRITERIA</span>
           </div>
           <div className="mono" style={{ display: 'flex', gap: '0.4rem', color: 'var(--text-2)', fontSize: '0.65rem', flexWrap: 'wrap' }}>
              <span>PM2.5</span>•<span>PM10</span>•<span>NO₂</span>•<span>SO₂</span>•<span>O₃</span>•<span>CO</span>
           </div>
        </div>

      </div>
    </SpotlightCard>
  );
}
