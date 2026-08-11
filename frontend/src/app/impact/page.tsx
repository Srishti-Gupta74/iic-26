'use client';

import { PolicyCards, EvidenceSection, FutureApps } from '@/components/PolicyCards';

const FORMULAS = [
  {
    label: 'CPCB AQI',
    formula: 'AQI = max(pollutant sub-indices)',
    note: 'The dominant pollutant controls the official AQI category.',
  },
  {
    label: 'PHV HCHO Anomaly',
    formula: 'PHV = ((HCHO_pixel - HCHO_mean) / HCHO_mean) × 100',
    note: 'A hotspot is meaningful when it is high relative to nearby background, not only high in absolute value.',
  },
  {
    label: 'Source Confidence',
    formula: 'Confidence = QA + persistence + fire + wind + CPCB',
    note: 'Every hotspot receives an evidence-backed confidence label.',
  },
];

export default function ImpactPage() {
  return (
    <>
      {/* Header */}
      <div className="page-header">
        <div className="label" style={{ color: 'var(--accent-success)' }}>IMPACT</div>
        <h1 className="heading-lg" style={{ marginTop: '0.5rem' }}>From hotspot to action.</h1>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.5rem' }}>
          Every detected hotspot ends with a monitoring priority, not just a map point.
          Antariksh Drishti turns evidence into cautious source-attribution hypotheses.
        </p>
      </div>

      {/* Policy Action Board */}
      <section>
        <div className="label" style={{ color: 'var(--accent-warm)', marginBottom: '0.5rem' }}>DECISION LAYER</div>
        <h2 className="heading-md" style={{ marginBottom: '1.25rem' }}>Policy action board.</h2>
        <PolicyCards />
      </section>

      <div className="section-divider" />

      {/* Evidence & Transparent Scoring */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>EVIDENCE & SCORING</div>
        <h2 className="heading-md">Transparent scoring. No hidden magic.</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
          Antariksh Drishti separates official AQI, HCHO anomaly strength and source confidence
          so the system remains explainable and honest about uncertainty.
        </p>
        <EvidenceSection />
      </section>

      <div className="section-divider" />

      {/* Formulas */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>KEY FORMULAS</div>
        <h2 className="heading-md" style={{ marginBottom: '1.25rem' }}>The math behind the scores.</h2>
        <div className="content-grid cols-3">
          {FORMULAS.map((f) => (
            <div key={f.label} className="frost-card no-hover" style={{ padding: '1.5rem' }}>
              <div className="label" style={{ marginBottom: '0.75rem', color: 'var(--accent)' }}>{f.label}</div>
              <code style={{
                display: 'block',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                background: 'var(--bg-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--accent)',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
              }}>{f.formula}</code>
              <p style={{
                fontSize: '0.82rem',
                color: 'var(--text-2)',
                marginTop: '0.75rem',
                lineHeight: 1.5,
              }}>{f.note}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Future Applications */}
      <section>
        <div className="label" style={{ color: 'var(--accent-success)', marginBottom: '0.5rem' }}>THE REACH</div>
        <h2 className="heading-md">From orbit to policy.</h2>
        <p className="body-md" style={{ maxWidth: '500px', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
          Applications that extend satellite-derived air quality intelligence into policy and public health.
        </p>
        <FutureApps />
      </section>

      <div className="section-divider" />

      {/* Final Impact Statement */}
      <section style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        marginBottom: '2rem',
        borderRadius: '20px',
        background: 'radial-gradient(ellipse at center, var(--bg-card) 0%, var(--bg-primary) 100%)',
        border: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Glow */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="heading-xl" style={{ maxWidth: '600px', margin: '0 auto' }}>
            We cannot improve
            <br />
            <span style={{ color: 'var(--accent)' }}>what we cannot see.</span>
          </h2>
          <p className="body-md" style={{ maxWidth: '450px', margin: '1.5rem auto 0' }}>
            Built for Bharatiya Antariksh Hackathon 2026 · Challenge 03.
            Satellite-derived air quality intelligence for India.
          </p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <span className="badge accent">INSAT-3D · Sentinel-5P</span>
            <span className="badge warm">CPCB · ERA5 · VIIRS</span>
            <span className="badge success">Random Forest · CNN-LSTM</span>
          </div>
        </div>
      </section>
    </>
  );
}
