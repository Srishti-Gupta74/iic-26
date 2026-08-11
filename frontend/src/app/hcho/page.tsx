'use client';

import { useState } from 'react';
import { StatCard } from '@/components/StatCard';

const SOURCE_REGIONS = {
  'Indo-Gangetic Plain': { level: 'High', contribution: 65, sources: ['Agricultural Burning (45%)', 'Industrial Emissions (30%)', 'Vehicular Pollution (25%)'], color: 'var(--accent-danger)' },
  'North-East India': { level: 'Moderate', contribution: 15, sources: ['Biomass Burning (50%)', 'Forest Fires (35%)', 'Urban Emissions (15%)'], color: 'var(--accent-warm)' },
  'Central India': { level: 'Moderate', contribution: 10, sources: ['Forest Fires (40%)', 'Industrial Activities (35%)', 'Agricultural Burning (25%)'], color: 'var(--accent-warm)' },
  'Southern India': { level: 'Low', contribution: 10, sources: ['Urban Emissions (50%)', 'Industrial Zones (30%)', 'Biomass Burning (20%)'], color: 'var(--accent-success)' },
};

const FIRE_CORR = [
  { month: 'Oct', fires: 456, hcho: 5.8 },
  { month: 'Nov', fires: 523, hcho: 6.2 },
  { month: 'Dec', fires: 298, hcho: 4.5 },
  { month: 'Jan', fires: 134, hcho: 3.2 },
  { month: 'Feb', fires: 89, hcho: 2.8 },
  { month: 'Mar', fires: 145, hcho: 3.5 },
  { month: 'Apr', fires: 267, hcho: 4.8 },
  { month: 'May', fires: 345, hcho: 5.4 },
];

const BURN_STATES = [
  { label: 'Before burning', text: 'Background HCHO and PM2.5 remain closer to seasonal baseline. Fire pixels are sparse.', metrics: ['Fire signal low', 'HCHO baseline', 'AQI watch'] },
  { label: 'During burning', text: 'Fire clusters intensify across agricultural belts. CO, aerosols and HCHO anomaly signals rise.', metrics: ['Fire signal high', 'HCHO rising', 'AQI pressure'] },
  { label: 'After burning', text: 'Downwind regions show delayed HCHO and AQI response depending on wind and boundary-layer conditions.', metrics: ['Lag check', 'Wind alignment', 'Downwind warning'] },
];

const TRANSPORT_STEPS = [
  { num: '01', label: 'Source Window', desc: 'Find upwind fires, industrial signals or urban VOC pressure.' },
  { num: '02', label: 'Wind Alignment', desc: 'Check whether reanalysis winds plausibly carry the plume.' },
  { num: '03', label: 'Receptor Impact', desc: 'Compare downwind HCHO and AQI response with CPCB context.' },
];

function CorrelationChart() {
  const maxFires = Math.max(...FIRE_CORR.map((d) => d.fires));
  const maxHcho = Math.max(...FIRE_CORR.map((d) => d.hcho));
  const h = 160;
  const w = 100; // percent

  return (
    <div className="frost-card no-hover">
      <div className="label" style={{ marginBottom: '1rem' }}>FIRE–HCHO CORRELATION</div>
      <div style={{ display: 'flex', gap: '4px', alignItems: 'end', height: `${h}px` }}>
        {FIRE_CORR.map((d) => (
          <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            {/* HCHO dot */}
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'var(--accent)',
              marginBottom: `${(d.hcho / maxHcho) * (h - 40)}px`,
              boxShadow: '0 0 6px var(--accent)',
            }} />
            {/* Fire bar */}
            <div style={{
              width: '100%',
              height: `${(d.fires / maxFires) * (h - 40)}px`,
              background: 'linear-gradient(180deg, var(--accent-warm), var(--accent-warm)44)',
              borderRadius: '3px 3px 0 0',
              minHeight: '4px',
            }} />
            <span className="mono" style={{ fontSize: '0.55rem', color: 'var(--text-3)' }}>{d.month}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.75rem' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <span style={{ width: '12px', height: '8px', background: 'var(--accent-warm)', borderRadius: '2px', display: 'block' }} />
          <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--text-3)' }}>Fire count</span>
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <span style={{ width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%', display: 'block' }} />
          <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--text-3)' }}>HCHO level</span>
        </span>
      </div>
    </div>
  );
}

export default function HCHOPage() {
  const [burnPhase, setBurnPhase] = useState(1);
  const state = BURN_STATES[burnPhase];

  return (
    <>
      {/* Header */}
      <div className="page-header">
        <div className="label" style={{ color: 'var(--accent-warm)' }}>HCHO ANALYSIS</div>
        <h1 className="heading-lg" style={{ marginTop: '0.5rem' }}>Formaldehyde is the air turning reactive.</h1>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.5rem' }}>
          HCHO is a short-lived product of VOC oxidation — a fingerprint of emissions and
          biomass burning, and a precursor that helps build ground-level ozone.
        </p>
      </div>

      {/* HCHO pathway diagram */}
      <div className="frost-card no-hover" style={{ marginBottom: '1.5rem', padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          {[
            { label: 'VOCs', sub: 'Volatile Organic Compounds' },
            null,
            { label: 'HCHO', sub: 'Formaldehyde' },
            null,
            { label: 'O₃', sub: 'Ground-level Ozone' },
          ].map((node, i) => node ? (
            <div key={node.label} style={{
              width: '120px', height: '120px', borderRadius: '50%',
              border: `2px solid ${i === 2 ? 'var(--accent-warm)' : 'var(--accent)'}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              background: `${i === 2 ? 'var(--accent-warm)' : 'var(--accent)'}11`,
            }}>
              <div className="heading-md" style={{ color: i === 2 ? 'var(--accent-warm)' : 'var(--accent)' }}>{node.label}</div>
              <div className="mono" style={{ fontSize: '0.55rem', color: 'var(--text-3)', textAlign: 'center', maxWidth: '80px' }}>{node.sub}</div>
            </div>
          ) : (
            <svg key={`arrow-${i}`} width="40" height="20" viewBox="0 0 40 20">
              <path d="M0 10 L30 10" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
              <path d="M28 5 L36 10 L28 15" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
            </svg>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-3)' }}>
            + OH → HCHO → + sunlight, NOₓ → O₃ · Biomass burning is a direct HCHO source
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="content-grid cols-4" style={{ marginBottom: '1.5rem' }}>
        <StatCard label="PHV Anomalies" value="2.8%" sub="Cells flagged as HVA" accentColor="var(--accent-warm)" animate={false} />
        <StatCard label="Gi* Significant" value={1102} sub="FDR p<0.05" accentColor="var(--accent)" />
        <StatCard label="Clusters Formed" value={68} sub="Connected-component" accentColor="var(--accent-success)" />
        <StatCard label="Fire Pixels" value={741} sub="Within 150km of Delhi path" accentColor="var(--accent-danger)" />
      </div>

      <div className="section-divider" />

      {/* Source Attribution */}
      <section>
        <div className="label" style={{ color: 'var(--accent-warm)', marginBottom: '0.5rem' }}>SOURCE ATTRIBUTION</div>
        <h2 className="heading-md">Where the HCHO comes from.</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.25rem' }}>
          <div>
            {Object.entries(SOURCE_REGIONS).map(([region, data]) => (
              <div key={region} className="frost-card" style={{ marginBottom: '0.75rem', padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <h3 className="heading-sm">{region}</h3>
                  <span className={`badge ${data.level === 'High' ? 'danger' : data.level === 'Moderate' ? 'warm' : 'success'}`}>
                    {data.level}
                  </span>
                </div>
                <div className="metric-bar" style={{ marginTop: '0.75rem' }}>
                  <div className="fill" style={{
                    width: `${data.contribution}%`,
                    background: `linear-gradient(90deg, ${data.color}66, ${data.color})`,
                  }} />
                </div>
                <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)', marginTop: '0.4rem' }}>
                  {data.contribution}% contribution
                </div>
                <div style={{ marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {data.sources.map((s) => (
                    <span key={s} className="badge accent" style={{ fontSize: '0.55rem' }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <CorrelationChart />
        </div>
      </section>

      <div className="section-divider" />

      {/* Biomass Burning */}
      <section>
        <div className="label" style={{ color: 'var(--accent-warm)', marginBottom: '0.5rem' }}>BIOMASS BURNING</div>
        <h2 className="heading-md">When the fields burn, the air answers.</h2>
        <p className="body-md" style={{ maxWidth: '550px', marginTop: '0.5rem' }}>
          Through the post-monsoon stubble season, fire counts rise over Punjab and Haryana.
        </p>

        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
          {BURN_STATES.map((s, i) => (
            <button key={s.label} onClick={() => setBurnPhase(i)} className="btn-secondary" style={{
              background: i === burnPhase ? 'var(--accent-dim)' : 'transparent',
              borderColor: i === burnPhase ? 'var(--accent)' : 'var(--border)',
              color: i === burnPhase ? 'var(--accent)' : 'var(--text-2)',
            }}>
              {s.label}
            </button>
          ))}
        </div>

        <p className="body-md" style={{ maxWidth: '600px', marginTop: '1rem' }}>{state.text}</p>

        <div className="content-grid cols-3" style={{ marginTop: '1rem' }}>
          {state.metrics.map((m) => (
            <div key={m} className="frost-card" style={{ padding: '1rem', textAlign: 'center' }}>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-2)' }}>{m}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Atmospheric Transport */}
      <section style={{ marginBottom: '2rem' }}>
        <div className="label" style={{ color: 'var(--accent-warm)', marginBottom: '0.5rem' }}>ATMOSPHERIC TRANSPORT</div>
        <h2 className="heading-md">The air carries it.</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
          Pollution does not stay where it is made. Back-trajectories and fire pixel intersection
          form an evidence chain, not a standalone proof.
        </p>

        <div className="content-grid cols-3" style={{ marginBottom: '1.5rem' }}>
          {TRANSPORT_STEPS.map((s) => (
            <div key={s.label} className="frost-card" style={{ padding: '1.25rem' }}>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>{s.num}</div>
              <h3 className="heading-sm" style={{ marginBottom: '0.5rem' }}>{s.label}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.5 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="frost-card no-hover" style={{ padding: '1.5rem' }}>
          <div className="label" style={{ marginBottom: '1rem' }}>DELHI RECEPTOR — 48-HOUR BACK-TRAJECTORY</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <div>
              <div className="stat-label">Path Nodes</div>
              <div className="heading-md" style={{ color: 'var(--accent)' }}>17</div>
            </div>
            <div>
              <div className="stat-label">Fire Pixels Near Path</div>
              <div className="heading-md" style={{ color: 'var(--accent-warm)' }}>741</div>
            </div>
            <div>
              <div className="stat-label">Interpretation</div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-2)', lineHeight: 1.5 }}>
                Punjab stubble burning drives Delhi HCHO enhancement — mechanistic evidence via fire-trajectory intersection.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
