'use client';

import React from 'react';
import { PolicyCards, EvidenceSection, FutureApps } from '@/components/PolicyCards';
import { LiveTelemetryTicker } from '@/components/LiveTelemetryTicker';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { ShinyText } from '@/components/reactbits/ShinyText';
import { GlassBadge } from '@/components/reactbits/GlassBadge';
import { AuroraBackground } from '@/components/reactbits/AuroraBackground';

const FORMULAS = [
  {
    label: 'CPCB AQI',
    formula: 'AQI = max(pollutant sub-indices)',
    note: 'The dominant pollutant controls the official AQI category.',
    color: '#00f5d4',
  },
  {
    label: 'PHV HCHO Anomaly',
    formula: 'PHV = ((HCHO_pixel - HCHO_mean) / HCHO_mean) × 100',
    note: 'A hotspot is meaningful when it is high relative to nearby background, not only high in absolute value.',
    color: '#ff9e00',
  },
  {
    label: 'Source Confidence',
    formula: 'Confidence = QA + persistence + fire + wind + CPCB',
    note: 'Every hotspot receives an evidence-backed confidence label.',
    color: '#818cf8',
  },
];

export default function ImpactPage() {
  return (
    <AuroraBackground>
      <LiveTelemetryTicker />

      {/* Header */}
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <GlassBadge variant="emerald">Policy Decision Layer</GlassBadge>
          <GlassBadge variant="amber">Transparent Confidence Scorer</GlassBadge>
          <GlassBadge variant="cyan">NCAP Alignment</GlassBadge>
        </div>
        <h1 className="heading-lg" style={{ marginTop: '0.65rem' }}>
          From Hotspot to{' '}
          <span className="gradient-text">
            <ShinyText text="Policy Action." speed={4} />
          </span>
        </h1>
        <p className="body-md" style={{ maxWidth: '650px', marginTop: '0.5rem' }}>
          Every detected hotspot ends with a monitoring priority, not just a map point.
          Antariksh Drishti turns evidence into cautious source-attribution hypotheses.
        </p>
      </div>

      {/* Policy Action Board */}
      <section>
        <div className="label" style={{ color: 'var(--accent-warm)', marginBottom: '0.5rem' }}>DECISION LAYER</div>
        <h2 className="heading-md" style={{ marginBottom: '1.5rem' }}>Policy action board.</h2>
        <PolicyCards />
      </section>

      <div className="section-divider" />

      {/* Evidence & Transparent Scoring */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>EVIDENCE & SCORING</div>
        <h2 className="heading-md">Transparent scoring. No hidden magic.</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
          Antariksh Drishti separates official AQI, HCHO anomaly strength and source confidence
          so the system remains explainable and honest about uncertainty.
        </p>
        <EvidenceSection />
      </section>

      <div className="section-divider" />

      {/* Formulas */}
      <section>
        <div className="label" style={{ color: 'var(--accent-indigo)', marginBottom: '0.5rem' }}>KEY FORMULAS</div>
        <h2 className="heading-md" style={{ marginBottom: '1.5rem' }}>The math behind the scores.</h2>
        <div className="content-grid cols-3">
          {FORMULAS.map((f) => (
            <SpotlightCard key={f.label} spotlightColor={`${f.color}20`} borderColor={`${f.color}55`}>
              <div style={{ padding: '1.5rem' }}>
                <div className="label" style={{ marginBottom: '0.85rem', color: f.color }}>{f.label}</div>
                <code style={{
                  display: 'block',
                  padding: '0.85rem 1.1rem',
                  borderRadius: '12px',
                  background: 'rgba(4, 8, 20, 0.7)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: f.color,
                  lineHeight: 1.65,
                  whiteSpace: 'pre-wrap',
                  border: '1px solid var(--glass-border)',
                }}>{f.formula}</code>
                <p style={{
                  fontSize: '0.86rem',
                  color: 'var(--text-2)',
                  marginTop: '0.85rem',
                  lineHeight: 1.55,
                }}>{f.note}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Future Applications */}
      <section>
        <div className="label" style={{ color: 'var(--accent-success)', marginBottom: '0.5rem' }}>THE REACH</div>
        <h2 className="heading-md">From orbit to policy.</h2>
        <p className="body-md" style={{ maxWidth: '500px', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
          Applications that extend satellite-derived air quality intelligence into policy and public health.
        </p>
        <FutureApps />
      </section>

      <div className="section-divider" />

      {/* Final Impact Statement */}
      <section style={{ marginBottom: '2.5rem' }}>
        <SpotlightCard spotlightColor="rgba(0, 245, 212, 0.2)" borderColor="rgba(0, 245, 212, 0.45)">
          <div style={{
            textAlign: 'center',
            padding: '4.5rem 2rem',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <h2 className="heading-xl" style={{ maxWidth: '700px', margin: '0 auto' }}>
              We cannot improve
              <br />
              <span className="gradient-text">
                <ShinyText text="what we cannot see." speed={5} />
              </span>
            </h2>
            <p className="body-md" style={{ maxWidth: '500px', margin: '1.5rem auto 0' }}>
              Built for Bharatiya Antariksh Hackathon 2026 · Challenge 03.
              Satellite-derived air quality intelligence for India.
            </p>
            <div style={{ marginTop: '1.75rem', display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <GlassBadge variant="cyan">INSAT-3D · Sentinel-5P</GlassBadge>
              <GlassBadge variant="amber">CPCB · ERA5 · VIIRS</GlassBadge>
              <GlassBadge variant="indigo">Random Forest · CNN-LSTM</GlassBadge>
            </div>
          </div>
        </SpotlightCard>
      </section>
    </AuroraBackground>
  );
}
