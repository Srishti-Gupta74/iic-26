'use client';

import React, { useState } from 'react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { GlassBadge } from '@/components/reactbits/GlassBadge';

// CPCB Breakpoints
function calcSubIndex(conc: number, pollutant: string): number {
  if (pollutant === 'pm25') {
    if (conc <= 30) return (conc / 30) * 50;
    if (conc <= 60) return 50 + ((conc - 30) / 30) * 50;
    if (conc <= 90) return 100 + ((conc - 60) / 30) * 100;
    if (conc <= 120) return 200 + ((conc - 90) / 30) * 100;
    if (conc <= 250) return 300 + ((conc - 120) / 130) * 100;
    return 400 + ((conc - 250) / 130) * 100;
  }
  if (pollutant === 'pm10') {
    if (conc <= 50) return (conc / 50) * 50;
    if (conc <= 100) return 50 + ((conc - 50) / 50) * 50;
    if (conc <= 250) return 100 + ((conc - 100) / 150) * 100;
    if (conc <= 350) return 200 + ((conc - 250) / 100) * 100;
    if (conc <= 430) return 300 + ((conc - 350) / 80) * 100;
    return 400 + ((conc - 430) / 80) * 100;
  }
  if (pollutant === 'no2') {
    if (conc <= 40) return (conc / 40) * 50;
    if (conc <= 80) return 50 + ((conc - 40) / 40) * 50;
    if (conc <= 180) return 100 + ((conc - 80) / 100) * 100;
    if (conc <= 280) return 200 + ((conc - 180) / 100) * 100;
    if (conc <= 400) return 300 + ((conc - 280) / 120) * 100;
    return 400 + ((conc - 400) / 120) * 100;
  }
  return Math.min(500, conc * 1.2);
}

export function InteractiveAqiCalculator() {
  const [pm25, setPm25] = useState(145);
  const [pm10, setPm10] = useState(210);
  const [no2, setNo2] = useState(65);

  const subPm25 = Math.round(calcSubIndex(pm25, 'pm25'));
  const subPm10 = Math.round(calcSubIndex(pm10, 'pm10'));
  const subNo2 = Math.round(calcSubIndex(no2, 'no2'));

  const finalAqi = Math.max(subPm25, subPm10, subNo2);

  let category = 'Good';
  let catColor = 'var(--aqi-good)';
  let badgeVariant: 'emerald' | 'amber' | 'coral' | 'cyan' = 'emerald';
  let advice = 'Air quality is satisfactory. Enjoy outdoor activities!';

  if (finalAqi > 400) {
    category = 'Severe';
    catColor = 'var(--aqi-severe)';
    badgeVariant = 'coral';
    advice = 'Emergency conditions. Avoid all outdoor physical activity; wear N95 mask indoors.';
  } else if (finalAqi > 300) {
    category = 'Very Poor';
    catColor = 'var(--aqi-verypoor)';
    badgeVariant = 'coral';
    advice = 'Respiratory illness risk on prolonged exposure. Avoid strenuous outdoor activity.';
  } else if (finalAqi > 200) {
    category = 'Poor';
    catColor = 'var(--aqi-poor)';
    badgeVariant = 'amber';
    advice = 'Breathing discomfort to most people on prolonged exposure. Limit outdoor exertion.';
  } else if (finalAqi > 100) {
    category = 'Moderate';
    catColor = 'var(--aqi-moderate)';
    badgeVariant = 'amber';
    advice = 'Acceptable air quality; sensitive individuals may experience slight irritation.';
  } else if (finalAqi > 50) {
    category = 'Satisfactory';
    catColor = 'var(--aqi-satisfactory)';
    badgeVariant = 'emerald';
    advice = 'Minor breathing discomfort to sensitive people.';
  }

  return (
    <SpotlightCard spotlightColor={`${catColor}15`} borderColor={`${catColor}44`}>
      <div style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div>
            <div className="label" style={{ color: 'var(--accent)' }}>INTERACTIVE SIMULATOR</div>
            <h3 className="heading-sm" style={{ marginTop: '0.2rem' }}>CPCB AQI Piecewise Calculator</h3>
          </div>
          <GlassBadge variant={badgeVariant} pulse={finalAqi > 200}>
            {category}
          </GlassBadge>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem' }}>
          {/* Sliders */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }} className="mono">
                <span style={{ fontSize: '0.78rem', color: 'var(--text-1)', fontWeight: 600 }}>PM₂.₅ Concentration</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--accent-danger)' }}>{pm25} µg/m³ (Sub-index: {subPm25})</span>
              </div>
              <input
                type="range" min={0} max={350} value={pm25}
                onChange={(e) => setPm25(Number(e.target.value))}
                style={{
                  width: '100%', height: '6px', borderRadius: '3px', appearance: 'none',
                  background: `linear-gradient(90deg, var(--accent) 0%, var(--accent-danger) ${(pm25 / 350) * 100}%, rgba(255,255,255,0.1) 0%)`,
                  outline: 'none', cursor: 'pointer',
                }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }} className="mono">
                <span style={{ fontSize: '0.78rem', color: 'var(--text-1)', fontWeight: 600 }}>PM₁₀ Concentration</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--accent-warm)' }}>{pm10} µg/m³ (Sub-index: {subPm10})</span>
              </div>
              <input
                type="range" min={0} max={500} value={pm10}
                onChange={(e) => setPm10(Number(e.target.value))}
                style={{
                  width: '100%', height: '6px', borderRadius: '3px', appearance: 'none',
                  background: `linear-gradient(90deg, var(--accent) 0%, var(--accent-warm) ${(pm10 / 500) * 100}%, rgba(255,255,255,0.1) 0%)`,
                  outline: 'none', cursor: 'pointer',
                }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }} className="mono">
                <span style={{ fontSize: '0.78rem', color: 'var(--text-1)', fontWeight: 600 }}>NO₂ Concentration</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)' }}>{no2} µg/m³ (Sub-index: {subNo2})</span>
              </div>
              <input
                type="range" min={0} max={300} value={no2}
                onChange={(e) => setNo2(Number(e.target.value))}
                style={{
                  width: '100%', height: '6px', borderRadius: '3px', appearance: 'none',
                  background: `linear-gradient(90deg, var(--accent) 0%, var(--accent-cyan) ${(no2 / 300) * 100}%, rgba(255,255,255,0.1) 0%)`,
                  outline: 'none', cursor: 'pointer',
                }}
              />
            </div>
          </div>

          {/* Governed AQI Output Box */}
          <div style={{
            padding: '1.5rem',
            background: 'rgba(241, 245, 249, 0.9)',
            backdropFilter: 'blur(16px)',
            borderRadius: '16px',
            border: `1px solid ${catColor}44`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            boxShadow: `inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 8px 24px ${catColor}15`,
          }}>
            <div className="label" style={{ fontSize: '0.62rem' }}>GOVERNING AQI (MAX-RULE)</div>
            <div className="heading-xl" style={{ color: catColor, margin: '0.2rem 0' }}>
              {finalAqi}
            </div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-2)', marginBottom: '0.75rem' }}>
              Governing Pollutant: {subPm25 >= subPm10 && subPm25 >= subNo2 ? 'PM2.5' : subPm10 >= subNo2 ? 'PM10' : 'NO₂'}
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-3)', lineHeight: 1.5 }}>
              {advice}
            </p>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
