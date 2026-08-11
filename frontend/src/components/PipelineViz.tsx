'use client';

import { useState } from 'react';

const INPUTS = [
  { id: 'insat', label: 'INSAT-3D', sub: 'Geostationary AOD · 10 km · 30-min', icon: '🛰️' },
  { id: 's5p', label: 'Sentinel-5P', sub: 'TROPOMI NO₂ SO₂ CO O₃ HCHO columns', icon: '🌍' },
  { id: 'era5', label: 'ERA5', sub: 'Reanalysis met + boundary-layer height', icon: '🌤️' },
  { id: 'cpcb', label: 'CPCB', sub: 'Ground-station truth · PM2.5 PM10 NO₂ SO₂ O₃ CO', icon: '📡' },
  { id: 'viirs', label: 'VIIRS Fire', sub: '375 m active fire · FRP', icon: '🔥' },
  { id: 'modis', label: 'MODIS', sub: 'Fire / burned area / EVI', icon: '🌿' },
];

const STAGES = [
  { id: 'fusion', label: 'Data Fusion', sub: 'Co-register all sources onto one grid', icon: '🔗' },
  { id: 'pre', label: 'Processing', sub: 'QA filter · regrid · collocate · features', icon: '⚙️' },
  { id: 'ml', label: 'Random Forest', sub: 'Per-pollutant predictor (deployed)', icon: '🌲' },
];

const OUTPUTS = [
  { id: 'aqi', label: 'AQI Maps', sub: 'Surface pollutants → CPCB AQI → daily maps', icon: '🗺️' },
  { id: 'hcho', label: 'HCHO Hotspots', sub: 'PHV / Getis-Ord Gi* detection', icon: '🔬' },
  { id: 'transport', label: 'Transport', sub: 'ERA5 back-trajectories', icon: '💨' },
];

export function PipelineViz() {
  const [active, setActive] = useState<{ label: string; sub: string } | null>(null);

  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr auto 1fr',
        gap: '1rem',
        alignItems: 'start',
      }}>
        {/* Inputs column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div className="label" style={{ marginBottom: '0.5rem', color: 'var(--accent)' }}>INPUT SOURCES</div>
          {INPUTS.map((n) => (
            <div
              key={n.id}
              className="pipeline-node"
              onMouseEnter={() => setActive(n)}
              onMouseLeave={() => setActive(null)}
              style={{
                flexDirection: 'row',
                gap: '0.75rem',
                padding: '0.6rem 0.8rem',
                textAlign: 'left',
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>{n.icon}</span>
              <div>
                <div className="node-label" style={{ fontSize: '0.78rem' }}>{n.label}</div>
                <div className="node-sub" style={{ marginTop: '2px' }}>{n.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Arrow 1 */}
        <div style={{ alignSelf: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <svg width="40" height="20" viewBox="0 0 40 20">
            <path d="M0 10 L30 10" stroke="var(--accent)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
            <path d="M28 5 L36 10 L28 15" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
          </svg>
        </div>

        {/* Processing stages */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div className="label" style={{ marginBottom: '0.5rem', color: 'var(--accent)' }}>PROCESSING</div>
          {STAGES.map((s) => (
            <div
              key={s.id}
              className="pipeline-node"
              onMouseEnter={() => setActive(s)}
              onMouseLeave={() => setActive(null)}
              style={{ padding: '1rem' }}
            >
              <span style={{ fontSize: '1.4rem' }}>{s.icon}</span>
              <div className="node-label">{s.label}</div>
              <div className="node-sub">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Arrow 2 */}
        <div style={{ alignSelf: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <svg width="40" height="20" viewBox="0 0 40 20">
            <path d="M0 10 L30 10" stroke="var(--accent)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
            <path d="M28 5 L36 10 L28 15" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
          </svg>
        </div>

        {/* Output column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div className="label" style={{ marginBottom: '0.5rem', color: 'var(--accent-warm)' }}>OUTPUTS</div>
          {OUTPUTS.map((o) => (
            <div
              key={o.id}
              className="pipeline-node"
              onMouseEnter={() => setActive(o)}
              onMouseLeave={() => setActive(null)}
              style={{ borderColor: 'var(--border-warm)', padding: '1rem' }}
            >
              <span style={{ fontSize: '1.4rem' }}>{o.icon}</span>
              <div className="node-label">{o.label}</div>
              <div className="node-sub">{o.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Hover readout */}
      <div style={{
        marginTop: '1rem',
        padding: '0.75rem 1rem',
        borderTop: '1px solid var(--border)',
        minHeight: '44px',
      }}>
        {active ? (
          <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-2)' }}>
            <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{active.label}</span>
            {' — '}{active.sub}
          </span>
        ) : (
          <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>
            Hover a node to inspect the data flow
          </span>
        )}
      </div>
    </div>
  );
}

export function ModelDiagram() {
  const stages = [
    { label: 'Satellite Stack', sub: 'AOD + gases + met', color: 'var(--accent)' },
    { label: 'Feature Engineering', sub: 'collocate + FNR + lags', color: 'var(--accent)' },
    { label: 'Random Forest', sub: 'per-pollutant (deployed)', color: 'var(--accent-warm)' },
    { label: 'Surface AQI', sub: 'CPCB + RAPI index', color: 'var(--accent-success)' },
  ];

  return (
    <div>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        overflowX: 'auto',
        padding: '1rem 0',
      }}>
        {stages.map((s, i) => (
          <div key={s.label} style={{ display: 'contents' }}>
            <div style={{
              minWidth: '160px',
              padding: '1rem 1.25rem',
              background: 'var(--bg-card)',
              border: `1px solid ${s.color}33`,
              borderRadius: '12px',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
                fontSize: '0.85rem',
                color: s.color,
              }}>{s.label}</div>
              <div className="mono" style={{
                fontSize: '0.65rem',
                color: 'var(--text-3)',
                marginTop: '4px',
              }}>{s.sub}</div>
            </div>
            {i < stages.length - 1 && (
              <svg width="32" height="16" viewBox="0 0 32 16" style={{ flexShrink: 0 }}>
                <path d="M0 8 L22 8" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
                <path d="M20 4 L28 8 L20 12" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
              </svg>
            )}
          </div>
        ))}
      </div>
      <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginTop: '0.5rem', lineHeight: 1.6 }}>
        Research / validated, not deployed: a CNN-LSTM (CNN for spatial structure, LSTM for temporal memory)
        is implemented and validated, but is not yet on the live map-generation path.
      </div>
    </div>
  );
}
