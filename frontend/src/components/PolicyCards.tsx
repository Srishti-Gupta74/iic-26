'use client';

import { useState } from 'react';

const ACTIONS = [
  {
    title: 'Crop Residue Burning',
    confidence: 'High',
    evidence: ['HCHO anomaly', 'VIIRS/MODIS fire cluster', 'downwind path'],
    action: 'Increase crop residue burning surveillance and issue downwind VOC precursor alerts.',
    icon: '',
  },
  {
    title: 'Urban-Industrial VOC',
    confidence: 'Medium',
    evidence: ['HCHO + NO2 / CO context', 'built-up region', 'repeated hotspot'],
    action: 'Prioritize VOC and NO2 source inspection around urban-industrial corridors.',
    icon: '',
  },
  {
    title: 'Port / Shipping',
    confidence: 'Medium',
    evidence: ['coastal HCHO/CO signal', 'port proximity', 'persistent anomaly'],
    action: 'Monitor port emissions and shipping-linked combustion signals.',
    icon: '',
  },
  {
    title: 'Biogenic VOC',
    confidence: 'Medium',
    evidence: ['high vegetation signal', 'high temperature', 'HCHO enhancement'],
    action: 'Flag ozone precursor risk during hot and stagnant conditions.',
    icon: '',
  },
  {
    title: 'Transported Plume',
    confidence: 'High',
    evidence: ['upwind source', 'wind alignment', 'downwind hotspot'],
    action: 'Warn receptor districts and cross-check with CPCB station trends.',
    icon: '',
  },
];

const EVIDENCE_CARDS = [
  {
    title: 'Sparse monitoring gap',
    confidence: 'High',
    claim: 'Ground stations provide accurate surface measurements, but many Indian regions remain spatially under-monitored.',
    note: 'Satellite layers help fill spatial gaps but require ground validation.',
  },
  {
    title: 'HCHO as VOC indicator',
    confidence: 'High',
    claim: 'HCHO is a useful proxy for VOC activity and ozone precursor chemistry.',
    note: 'HCHO columns indicate atmospheric VOC oxidation signals, not direct emissions alone.',
  },
  {
    title: 'Biomass burning influence',
    confidence: 'Medium',
    claim: 'Crop residue burning and forest fires can elevate aerosols, CO, VOCs and HCHO over downwind regions.',
    note: 'Fire count, wind fields and lag analysis strengthen attribution but do not prove causality alone.',
  },
  {
    title: 'Pollutant-first AQI',
    confidence: 'High',
    claim: 'Predicting individual pollutants before calculating AQI improves interpretability and validation.',
    note: 'The final AQI is only as reliable as the pollutant estimates and station validation.',
  },
];

function ConfidenceBadge({ level }: { level: string }) {
  const cls = level === 'High' ? 'success' : level === 'Medium' ? 'warm' : 'danger';
  return <span className={`badge ${cls}`}>{level} confidence</span>;
}

export function PolicyCards() {
  return (
    <div className="content-grid cols-3" style={{ gap: '1rem' }}>
      {ACTIONS.map((a) => (
        <div key={a.title} className="evidence-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 className="heading-sm">{a.title}</h3>
            <ConfidenceBadge level={a.confidence} />
          </div>
          <ul style={{ listStyle: 'none', marginBottom: '1rem' }}>
            {a.evidence.map((e) => (
              <li key={e} className="mono" style={{
                fontSize: '0.65rem',
                color: 'var(--text-3)',
                padding: '0.2rem 0',
              }}>
                + {e}
              </li>
            ))}
          </ul>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.6 }}>{a.action}</p>
        </div>
      ))}
    </div>
  );
}

export function EvidenceSection() {
  const [weights, setWeights] = useState({ anomaly: 70, fire: 55, wind: 70, persistence: 60 });
  const score = Math.round((weights.anomaly + weights.fire + weights.wind + weights.persistence) / 4);
  const level = score >= 70 ? 'High' : score >= 45 ? 'Medium' : 'Low';

  const controls: [keyof typeof weights, string][] = [
    ['anomaly', 'HCHO anomaly'],
    ['fire', 'Fire evidence'],
    ['wind', 'Wind alignment'],
    ['persistence', 'Persistence'],
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem' }}>
      <div className="content-grid cols-2">
        {EVIDENCE_CARDS.map((card) => (
          <div key={card.title} className="evidence-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h3 className="heading-sm">{card.title}</h3>
              <ConfidenceBadge level={card.confidence} />
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-2)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
              {card.claim}
            </p>
            <div style={{
              paddingTop: '0.75rem',
              borderTop: '1px solid var(--border)',
            }}>
              <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)' }}>
                Trust note: {card.note}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive confidence scorer */}
      <div className="frost-card no-hover">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div className="label" style={{ color: 'var(--accent)' }}>Demo Confidence</div>
          <ConfidenceBadge level={level} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {controls.map(([key, label]) => (
            <label key={key} style={{ display: 'block' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-2)' }}>{label}</span>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent)' }}>{weights[key]}%</span>
              </div>
              <input
                type="range" min={0} max={100} value={weights[key]}
                onChange={(e) => setWeights((w) => ({ ...w, [key]: Number(e.target.value) }))}
                style={{
                  width: '100%',
                  height: '4px',
                  appearance: 'none',
                  background: `linear-gradient(90deg, var(--accent) ${weights[key]}%, var(--border) ${weights[key]}%)`,
                  borderRadius: '2px',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              />
            </label>
          ))}
        </div>
        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          background: 'var(--bg-surface)',
          borderRadius: '10px',
          textAlign: 'center',
        }}>
          <div className="label" style={{ marginBottom: '0.5rem' }}>Composite Score</div>
          <div style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: '2.5rem',
            color: score >= 70 ? 'var(--accent-success)' : score >= 45 ? 'var(--accent-warm)' : 'var(--accent-danger)',
          }}>
            {score}%
          </div>
        </div>
      </div>
    </div>
  );
}

const APPS = [
  { title: 'NCAP', desc: 'Track non-attainment cities toward national targets', icon: '' },
  { title: 'Urban Planning', desc: 'Site infrastructure away from chronic exposure', icon: '' },
  { title: 'Public Health', desc: 'Quantify exposure where no monitor exists', icon: '' },
  { title: 'Climate', desc: 'Link air quality to emissions & climate', icon: '' },
  { title: 'ISRO Apps', desc: 'Operationalise INSAT-derived air quality', icon: '' },
  { title: 'Smart Cities', desc: 'Daily, hyperlocal air-quality intelligence', icon: '' },
];

export function FutureApps() {
  return (
    <div className="content-grid cols-3">
      {APPS.map((app) => (
        <div key={app.title} className="frost-card" style={{ textAlign: 'center', padding: '1.5rem' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{app.icon}</div>
          <h3 className="heading-sm" style={{ marginBottom: '0.5rem' }}>{app.title}</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.5 }}>{app.desc}</p>
        </div>
      ))}
    </div>
  );
}

// Trigger hot reload
