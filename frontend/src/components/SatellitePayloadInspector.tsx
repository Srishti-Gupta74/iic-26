'use client';

import React, { useState } from 'react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { GlassBadge } from '@/components/reactbits/GlassBadge';

const PAYLOADS = [
  {
    id: 'insat',
    name: 'INSAT-3D Imager',
    agency: 'MOSDAC / ISRO',
    type: 'Geostationary Satellite',
    altitude: '35,786 km Orbit',
    bands: 'Visible (0.55–0.75 µm) · SWIR (1.55–1.70 µm) · TIR1 & TIR2',
    res: '10 km AOD product, 30-min cadence',
    color: '#7c3aed',
    badgeVariant: 'cyan' as const,
    icon: '',
    description: 'India’s dedicated meteorological satellite supplying continuous geostationary AOD (Aerosol Optical Depth) over the Indian subcontinent.',
    specs: [
      { k: 'Temporal Cadence', v: 'Half-Hourly (30 min)' },
      { k: 'Spatial Grid', v: '10 km x 10 km' },
      { k: 'Key Output', v: 'AOD 550nm Raster' },
      { k: 'Sensor Type', v: '6-Channel Imager' },
    ],
  },
  {
    id: 's5p',
    name: 'Sentinel-5P TROPOMI',
    agency: 'ESA / Copernicus',
    type: 'Sun-Synchronous Polar',
    altitude: '824 km LEO Orbit',
    bands: 'UV-VIS (270–500 nm) · NIR (675–775 nm) · SWIR (2305–2385 nm)',
    res: '5.5 km x 3.5 km daily tropospheric column',
    color: '#818cf8',
    badgeVariant: 'indigo' as const,
    icon: '',
    description: 'High-resolution atmospheric spectrometer reading tropospheric columns of Formaldehyde (HCHO), NO₂, SO₂, CO, and O₃.',
    specs: [
      { k: 'Spectral Range', v: '270 nm to 2385 nm' },
      { k: 'Swath Width', v: '2,600 km Daily Global' },
      { k: 'Key Output', v: 'HCHO & NO₂ Columns' },
      { k: 'QA Threshold', v: 'qa_value > 0.5' },
    ],
  },
  {
    id: 'viirs',
    name: 'VIIRS / MODIS Fire',
    agency: 'NASA FIRMS / NOAA',
    type: 'Near-Real-Time Thermal',
    altitude: '824 km Orbit',
    bands: 'I-Band (3.74 µm) Thermal Anomaly Channel',
    res: '375 m pixel active fire detection',
    color: '#a78bfa',
    badgeVariant: 'amber' as const,
    icon: '',
    description: 'Thermal anomaly sensor detecting active fire pixels, crop residue burning (Punjab/Haryana), and Fire Radiative Power (FRP in MW).',
    specs: [
      { k: 'Fire Pixel Size', v: '375 meters' },
      { k: 'Primary Metric', v: 'FRP (MW / pixel)' },
      { k: 'Detection Threshold', v: 'FRP > 5 MW' },
      { k: 'Temporal Access', v: 'NRT (3 hours)' },
    ],
  },
  {
    id: 'era5',
    name: 'ERA5 Reanalysis',
    agency: 'ECMWF',
    type: 'Global Reanalysis',
    altitude: 'Surface to 0.01 hPa',
    bands: 'U/V Wind, Boundary Layer Height (BLH), RH, Temp, Pressure',
    res: '0.1° x 0.1° hourly grid',
    color: '#38bdf8',
    badgeVariant: 'emerald' as const,
    icon: '',
    description: 'Provides 4D meteorological reanalysis describing wind vectors, planetary boundary layer dynamics, and atmospheric transport corridors.',
    specs: [
      { k: 'Spatial Grid', v: '0.1° (~11 km)' },
      { k: 'Transport Metric', v: 'Kinematic Back-Trajectory' },
      { k: 'Boundary Layer', v: 'BLH Height (m)' },
      { k: 'Source Data', v: 'ECMWF CDS API' },
    ],
  },
];

export function SatellitePayloadInspector() {
  const [selectedId, setSelectedId] = useState('insat');
  const active = PAYLOADS.find((p) => p.id === selectedId) || PAYLOADS[0];

  return (
    <SpotlightCard spotlightColor={`${active.color}15`} borderColor={`${active.color}44`}>
      <div style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <div className="label" style={{ color: 'var(--accent)' }}>PAYLOAD TELEMETRY</div>
            <h3 className="heading-sm" style={{ marginTop: '0.2rem' }}>Interactive Satellite & Sensor Inspector</h3>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {PAYLOADS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.45rem 0.9rem',
                  borderRadius: '12px',
                  background: selectedId === p.id ? `${p.color}22` : 'rgba(255, 255, 255, 0.05)',
                  border: `1px solid ${selectedId === p.id ? p.color : 'rgba(100, 116, 139, 0.12)'}`,
                  color: selectedId === p.id ? p.color : 'var(--text-2)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  backdropFilter: 'blur(12px)',
                  transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <span>{p.icon}</span>
                <span>{p.id.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Detail Inspector Card */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '1.5rem',
          padding: '1.5rem',
          background: 'rgba(255, 255, 255, 0.6)',
          backdropFilter: 'blur(16px)',
          borderRadius: '16px',
          border: `1px solid ${active.color}44`,
          boxShadow: `inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 8px 24px ${active.color}15`,
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '2.2rem' }}>{active.icon}</span>
              <div>
                <h4 className="heading-md" style={{ color: active.color, fontSize: '1.35rem' }}>{active.name}</h4>
                <div style={{ marginTop: '0.2rem' }}>
                  <GlassBadge variant={active.badgeVariant}>
                    {active.agency} · {active.type}
                  </GlassBadge>
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-2)', marginTop: '0.85rem', lineHeight: 1.6 }}>
              {active.description}
            </p>

            <div style={{ marginTop: '1.25rem', paddingTop: '0.85rem', borderTop: '1px solid var(--glass-border)' }}>
              <div className="label" style={{ fontSize: '0.62rem', color: 'var(--text-3)' }}>SPECTRAL BANDS & CHANNELS</div>
              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-1)', marginTop: '4px' }}>
                {active.bands}
              </div>
            </div>
          </div>

          {/* Specs Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.75rem',
            alignContent: 'center',
          }}>
            {active.specs.map((spec) => (
              <div key={spec.k} style={{
                padding: '0.75rem 0.9rem',
                background: 'rgba(241, 245, 249, 0.7)',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)',
                backdropFilter: 'blur(12px)',
              }}>
                <div className="label" style={{ fontSize: '0.58rem', color: 'var(--text-3)' }}>{spec.k}</div>
                <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 600, color: active.color, marginTop: '3px' }}>
                  {spec.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
