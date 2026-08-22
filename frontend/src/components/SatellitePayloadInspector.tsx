'use client';

import React, { useState, useEffect } from 'react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { GlassBadge } from '@/components/reactbits/GlassBadge';
import { Satellite, Orbit, Radio, Activity, Cpu, ScanLine, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PAYLOADS = [
  {
    id: 'insat',
    name: 'INSAT-3D',
    type: 'Geostationary',
    status: 'ACTIVE',
    ping: '24ms',
    color: '#7c3aed',
    badgeVariant: 'indigo' as const,
    orbParams: { alt: '35,786 km', inc: '0.0°', period: '24 hrs' },
    specs: [
      { icon: <Activity size={16} />, k: 'Cadence', v: '30 min' },
      { icon: <ScanLine size={16} />, k: 'Resolution', v: '10 km²' },
      { icon: <Cpu size={16} />, k: 'Sensor', v: '6-Ch Imager' },
      { icon: <Radio size={16} />, k: 'Output', v: 'AOD 550nm' },
    ],
  },
  {
    id: 's5p',
    name: 'Sentinel-5P',
    type: 'Polar LEO',
    status: 'ACTIVE',
    ping: '18ms',
    color: '#6366f1',
    badgeVariant: 'indigo' as const,
    orbParams: { alt: '824 km', inc: '98.7°', period: '101 min' },
    specs: [
      { icon: <Activity size={16} />, k: 'Cadence', v: 'Daily Global' },
      { icon: <ScanLine size={16} />, k: 'Resolution', v: '5.5x3.5 km' },
      { icon: <Cpu size={16} />, k: 'Sensor', v: 'TROPOMI' },
      { icon: <Radio size={16} />, k: 'Output', v: 'HCHO, NO₂' },
    ],
  },
  {
    id: 'viirs',
    name: 'SNPP VIIRS',
    type: 'Polar LEO',
    status: 'NOMINAL',
    ping: '12ms',
    color: '#f59e0b',
    badgeVariant: 'amber' as const,
    orbParams: { alt: '824 km', inc: '98.7°', period: '101 min' },
    specs: [
      { icon: <Activity size={16} />, k: 'Cadence', v: 'NRT 3hrs' },
      { icon: <ScanLine size={16} />, k: 'Resolution', v: '375 m²' },
      { icon: <Cpu size={16} />, k: 'Sensor', v: 'I-Band Thermal' },
      { icon: <Radio size={16} />, k: 'Output', v: 'FRP (MW)' },
    ],
  },
  {
    id: 'era5',
    name: 'ECMWF ERA5',
    type: 'Reanalysis Model',
    status: 'SYNCING',
    ping: '8ms',
    color: '#38bdf8',
    badgeVariant: 'cyan' as const,
    orbParams: { alt: '0-80 km', inc: 'Global Grid', period: '1 hr' },
    specs: [
      { icon: <Activity size={16} />, k: 'Cadence', v: 'Hourly' },
      { icon: <ScanLine size={16} />, k: 'Resolution', v: '0.1° Grid' },
      { icon: <Cpu size={16} />, k: 'Model', v: '4D-Var Assimilation' },
      { icon: <Globe size={16} />, k: 'Output', v: 'U/V Winds, BLH' },
    ],
  },
];

const OrbitVisualizer = ({ payloadId, color }: { payloadId: string; color: string }) => {
  // Renders a meaningful SVG visualization based on the satellite's orbital characteristics
  return (
    <div style={{ width: '100%', height: '140px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="100%" height="100%" viewBox="0 0 200 140" style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id="earthGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* The Earth */}
        <circle cx="100" cy="70" r="28" fill="url(#earthGrad)" stroke="#7dd3fc" strokeWidth="1" />
        
        {/* Lat/Lon Grid on Earth */}
        <path d="M 80 70 A 20 28 0 0 0 120 70 M 80 70 A 20 28 0 0 1 120 70" fill="none" stroke="#7dd3fc" strokeWidth="0.5" strokeDasharray="2 2" opacity="0.6" />
        <path d="M 100 42 A 28 20 0 0 0 100 98 M 100 42 A 28 20 0 0 1 100 98" fill="none" stroke="#7dd3fc" strokeWidth="0.5" strokeDasharray="2 2" opacity="0.6" />

        {/* Orbit Path depending on Payload */}
        {payloadId === 'insat' && (
          // Geostationary - High Altitude, Equatorial
          <g>
            <ellipse cx="100" cy="70" rx="75" ry="18" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />
            <ellipse cx="100" cy="70" rx="75" ry="18" fill="none" stroke={color} strokeWidth="1.5" strokeDashoffset="0">
              <animate attributeName="stroke-dasharray" values="0, 500; 500, 0" dur="4s" repeatCount="indefinite" />
            </ellipse>
            <circle cx="25" cy="70" r="4" fill={color} filter="url(#glow)">
              <animateTransform attributeName="transform" type="rotate" from="0 100 70" to="360 100 70" dur="12s" repeatCount="indefinite" />
            </circle>
          </g>
        )}

        {(payloadId === 's5p' || payloadId === 'viirs') && (
          // Polar LEO - Low Altitude, Polar orbit
          <g>
            <ellipse cx="100" cy="70" rx="16" ry="55" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" transform="rotate(15 100 70)" />
            <circle cx="100" cy="15" r="3.5" fill={color} filter="url(#glow)">
              <animateTransform attributeName="transform" type="rotate" from="0 100 70" to="-360 100 70" dur="4s" repeatCount="indefinite" />
            </circle>
            {/* Show swath width projecting down to earth */}
            <path d="M 98 20 L 85 45 L 115 45 Z" fill={color} opacity="0.15">
              <animateTransform attributeName="transform" type="rotate" from="0 100 70" to="-360 100 70" dur="4s" repeatCount="indefinite" />
            </path>
          </g>
        )}

        {payloadId === 'era5' && (
          // Global Reanalysis Model - 4D Grid enveloping the earth
          <g>
            <circle cx="100" cy="70" r="36" fill="none" stroke={color} strokeWidth="1" opacity="0.4" />
            <circle cx="100" cy="70" r="44" fill="none" stroke={color} strokeWidth="1" opacity="0.2" strokeDasharray="2 4">
              <animateTransform attributeName="transform" type="rotate" from="0 100 70" to="360 100 70" dur="20s" repeatCount="indefinite" />
            </circle>
            
            {/* Nodes representing model grid points */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <circle key={i} cx="100" cy="70" r="2" fill={color} opacity="0.8">
                <animateTransform attributeName="transform" type="rotate" from={`${angle} 100 70`} to={`${angle + 360} 100 70`} dur="10s" repeatCount="indefinite" />
                <animate attributeName="cy" values="34; 26; 34" dur="2s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
              </circle>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
};

export function SatellitePayloadInspector() {
  const [selectedId, setSelectedId] = useState('insat');
  const active = PAYLOADS.find((p) => p.id === selectedId) || PAYLOADS[0];

  return (
    <SpotlightCard mode="glass">
      <div style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div className="label" style={{ color: 'var(--accent)' }}>SENSOR TELEMETRY ARRAY</div>
            <h3 className="heading-sm" style={{ marginTop: '0.2rem' }}>Payload Diagnostics</h3>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {PAYLOADS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.4rem 0.9rem',
                  borderRadius: '12px',
                  background: selectedId === p.id ? `color-mix(in srgb, ${p.color} 15%, transparent)` : 'var(--bg-surface)',
                  border: `1px solid ${selectedId === p.id ? `color-mix(in srgb, ${p.color} 40%, transparent)` : 'var(--border)'}`,
                  color: selectedId === p.id ? p.color : 'var(--text-2)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                <Satellite size={16} />
                {p.id.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(250px, 1fr) 1.5fr',
          gap: '1.5rem',
        }}>
          {/* Orbital Visualization Area */}
          <div style={{
            position: 'relative',
            background: 'var(--bg-secondary)',
            borderRadius: '16px',
            border: '1px solid var(--border)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            minHeight: '240px'
          }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.05, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
              >
                <OrbitVisualizer payloadId={active.id} color={active.color} />
                
                <div style={{ marginTop: '0.5rem' }}>
                  <GlassBadge variant={active.badgeVariant} pulse>
                    {active.status} • {active.ping}
                  </GlassBadge>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Telemetry Data Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                {/* Header info */}
                <div>
                  <h4 className="heading-lg" style={{ color: active.color, margin: 0, lineHeight: 1.2 }}>{active.name}</h4>
                  <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-2)', marginTop: '0.2rem' }}>
                    CLASS: {active.type.toUpperCase()}
                  </div>
                </div>

                {/* Orbital Params */}
                <div style={{
                  display: 'flex', gap: '1rem', padding: '0.75rem',
                  background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border)'
                }}>
                  <div style={{ flex: 1 }}>
                    <div className="label" style={{ fontSize: '0.55rem' }}>ALTITUDE</div>
                    <div className="mono" style={{ fontSize: '0.85rem', fontWeight: 600 }}>{active.orbParams.alt}</div>
                  </div>
                  <div style={{ flex: 1, borderLeft: '1px solid var(--border)', paddingLeft: '1rem' }}>
                    <div className="label" style={{ fontSize: '0.55rem' }}>INCLINATION</div>
                    <div className="mono" style={{ fontSize: '0.85rem', fontWeight: 600 }}>{active.orbParams.inc}</div>
                  </div>
                  <div style={{ flex: 1, borderLeft: '1px solid var(--border)', paddingLeft: '1rem' }}>
                    <div className="label" style={{ fontSize: '0.55rem' }}>PERIOD</div>
                    <div className="mono" style={{ fontSize: '0.85rem', fontWeight: 600 }}>{active.orbParams.period}</div>
                  </div>
                </div>

                {/* Sensor Specs */}
                <div style={{
                  display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', flex: 1
                }}>
                  {active.specs.map((s, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: '0.75rem',
                      padding: '0.75rem', borderRadius: '10px',
                      border: '1px solid var(--border)',
                      background: `linear-gradient(to right, color-mix(in srgb, ${active.color} 5%, transparent), transparent)`
                    }}>
                      <div style={{ color: active.color, opacity: 0.8 }}>{s.icon}</div>
                      <div>
                        <div className="label" style={{ fontSize: '0.55rem' }}>{s.k}</div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-1)' }}>{s.v}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
