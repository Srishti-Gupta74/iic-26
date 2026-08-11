'use client';

import Link from 'next/link';
import { StatCard } from '@/components/StatCard';

const CHAPTERS = [
  { href: '/dashboard', num: '01', label: 'AQI Dashboard', desc: 'Surface air quality across India — live city data, CPCB-validated model predictions.', icon: '📊' },
  { href: '/hcho', num: '02', label: 'HCHO Analysis', desc: 'VOC anomalies, biomass burning attribution, atmospheric transport evidence.', icon: '🔬' },
  { href: '/methodology', num: '03', label: 'Methodology', desc: 'Six satellite + ground streams fused by a Random Forest predictor.', icon: '⚙️' },
  { href: '/impact', num: '04', label: 'Impact', desc: 'Policy actions, evidence scoring, and applications from orbit to policy.', icon: '🎯' },
];

const POLLUTANTS = [
  { key: 'PM2.5', source: 'Combustion · vehicles · secondary aerosol', health: 'Penetrates deep into lungs & bloodstream', influence: 96 },
  { key: 'PM10', source: 'Dust · construction · road resuspension', health: 'Aggravates respiratory disease', influence: 84 },
  { key: 'NO₂', source: 'Traffic · power generation', health: 'Inflames airways; forms ozone & PM', influence: 78 },
  { key: 'SO₂', source: 'Coal combustion · smelting', health: 'Triggers asthma; acid aerosols', influence: 52 },
  { key: 'CO', source: 'Incomplete combustion · fires', health: 'Reduces blood oxygen capacity', influence: 48 },
  { key: 'O₃', source: 'Photochemical (NOₓ + VOCs + sun)', health: 'Damages lung tissue at ground level', influence: 66 },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section style={{ position: 'relative', minHeight: '70vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute',
          top: '20%',
          right: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '-5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(255, 171, 64, 0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <span className="badge accent">
              <div className="pulse-dot" style={{ width: '6px', height: '6px' }} />
              ISRO · Bharatiya Antariksh Hackathon 2026
            </span>
          </div>

          <h1 className="heading-xl" style={{ maxWidth: '700px' }}>
            Mapping India&apos;s Air Quality
            <br />
            <span style={{ color: 'var(--accent)' }}>From Orbit.</span>
          </h1>

          <p className="body-lg" style={{ maxWidth: '560px', marginTop: '1.5rem' }}>
            Leveraging satellite technology and machine learning to provide high-resolution
            air quality monitoring across India. Surface AQI predictions, HCHO hotspot detection,
            and biomass-burning attribution — validated against 161 CPCB stations.
          </p>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
            <Link href="/dashboard" className="btn-primary">
              Launch Dashboard
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/methodology" className="btn-secondary">
              View Methodology
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section style={{ marginTop: '1rem' }}>
        <div className="content-grid cols-4">
          <StatCard label="Annual Deaths" value="1.7M+" sub="Air pollution related" accentColor="var(--accent-danger)" animate={false} />
          <StatCard label="CPCB Stations" value={161} sub="Validated against" accentColor="var(--accent)" />
          <StatCard label="Grid Cells" value={4329} sub="Real AQI predictions" accentColor="var(--accent-warm)" />
          <StatCard label="NCAP Target" value="40%" sub="Pollution reduction goal" accentColor="var(--accent-success)" animate={false} />
        </div>
      </section>

      <div className="section-divider" />

      {/* Mission Snapshot */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>MISSION SNAPSHOT</div>
        <h2 className="heading-lg">Today&apos;s atmospheric intelligence.</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.75rem' }}>
          A snapshot of how Antariksh Drishti converts satellite observations, fire activity
          and atmospheric transport into AQI and HCHO hotspot intelligence.
        </p>

        <div style={{
          display: 'inline-flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginTop: '1.25rem',
          padding: '0.5rem 0.75rem',
          borderRadius: '8px',
          border: '1px solid var(--border)',
          background: 'var(--bg-card)',
        }}>
          <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--accent)' }}>Real TROPOMI · MODIS Layers</span>
          <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)' }}>Post-monsoon · India</span>
          <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)' }}>AQI = RF model, CPCB-validated</span>
        </div>

        <div className="content-grid cols-3" style={{ marginTop: '1.5rem' }}>
          {[
            ['Highest AQI Region', 'Delhi NCR', 'Very Poor risk corridor'],
            ['Strongest HCHO Hotspot', 'Western UP', 'VOC anomaly cluster'],
            ['Fire-linked Hotspots', '91', 'Real MODIS-attributed HCHO clusters'],
            ['Dominant Pollutant', 'PM2.5', 'Aerosol-driven AQI signal'],
            ['Transport Risk', 'High', 'Punjab/Haryana → Delhi NCR pathway'],
            ['Data Status', 'Real ✓', '161 CPCB stations · Oct–Dec 2025'],
          ].map(([label, value, sub]) => (
            <div key={label} className="frost-card" style={{ padding: '1.25rem' }}>
              <div className="label" style={{ marginBottom: '0.75rem' }}>{label}</div>
              <div className="heading-md">{value}</div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginTop: '0.5rem' }}>{sub}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Pollutant Breakdown */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>THE METRIC</div>
        <h2 className="heading-lg">Air quality, made of six numbers.</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.75rem' }}>
          The Air Quality Index folds six pollutants into a single value — the worst sub-index
          governs. Each pollutant has a source, a health cost, and a different weight.
        </p>

        <div style={{ marginTop: '1.5rem' }}>
          {POLLUTANTS.map((p, i) => (
            <div key={p.key} style={{
              display: 'grid',
              gridTemplateColumns: '80px 1fr 1fr 120px',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem 0',
              borderTop: i === 0 ? 'none' : '1px solid var(--border)',
            }}>
              <div className="heading-sm" style={{ color: 'var(--accent)' }}>{p.key}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-2)' }}>{p.source}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-2)' }}>{p.health}</div>
              <div>
                <div className="metric-bar">
                  <div className="fill" style={{
                    width: `${p.influence}%`,
                    background: `linear-gradient(90deg, var(--accent)44, var(--accent))`,
                  }} />
                </div>
                <div className="mono" style={{ fontSize: '0.6rem', color: 'var(--text-3)', marginTop: '4px' }}>
                  INFLUENCE {p.influence}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Chapter Navigation */}
      <section style={{ marginBottom: '3rem' }}>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>EXPLORE</div>
        <h2 className="heading-lg">Choose a chapter.</h2>
        <p className="body-md" style={{ maxWidth: '500px', marginTop: '0.75rem' }}>
          Each section is its own page — open the one you want.
        </p>

        <div className="content-grid cols-2" style={{ marginTop: '1.5rem' }}>
          {CHAPTERS.map((c) => (
            <Link key={c.href} href={c.href} className="frost-card" style={{
              display: 'block',
              padding: '1.5rem',
              textDecoration: 'none',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <span style={{ fontSize: '1.5rem' }}>{c.icon}</span>
                <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)' }}>{c.num}</span>
              </div>
              <h3 className="heading-md" style={{ marginTop: '1rem' }}>{c.label}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', marginTop: '0.5rem', lineHeight: 1.5 }}>{c.desc}</p>
              <div className="mono" style={{
                marginTop: '1rem',
                fontSize: '0.7rem',
                color: 'var(--accent)',
              }}>
                Enter →
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
