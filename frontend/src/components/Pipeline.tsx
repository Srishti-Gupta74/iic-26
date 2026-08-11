'use client';

import React, { useState } from 'react';

interface NodeDef {
  id: string;
  label: string;
  sub: string;
  icon: string;
  x: number;
  y: number;
  type: 'input' | 'stage' | 'output';
  color: string;
}

const INPUTS: NodeDef[] = [
  { id: 'insat', label: 'INSAT-3D', sub: 'Geostationary AOD · 10 km · 30-min (MOSDAC)', icon: '🛰️', x: 120, y: 50, type: 'input', color: 'var(--accent)' },
  { id: 's5p', label: 'Sentinel-5P', sub: 'TROPOMI NO₂ SO₂ CO O₃ HCHO columns', icon: '🌍', x: 120, y: 122, type: 'input', color: 'var(--accent-purple)' },
  { id: 'era5', label: 'ERA5', sub: 'Reanalysis meteorology + boundary-layer height', icon: '🌤️', x: 120, y: 194, type: 'input', color: 'var(--accent-cyan)' },
  { id: 'cpcb', label: 'CPCB', sub: 'Ground-station truth · PM2.5 PM10 NO₂ SO₂ O₃ CO', icon: '📡', x: 120, y: 266, type: 'input', color: 'var(--accent-success)' },
  { id: 'viirs', label: 'VIIRS', sub: '375 m active fire · FRP', icon: '🔥', x: 120, y: 338, type: 'input', color: 'var(--accent-warm)' },
  { id: 'modis', label: 'MODIS', sub: 'Fire / burned area / EVI', icon: '🌿', x: 120, y: 410, type: 'input', color: '#ffd600' },
];

const STAGES: NodeDef[] = [
  { id: 'fusion', label: 'Data Fusion', sub: 'Co-register all sources onto 1 km India backbone', icon: '🔗', x: 360, y: 230, type: 'stage', color: 'var(--accent)' },
  { id: 'pre', label: 'Processing', sub: 'QA filter · regrid · collocate · feature engineering', icon: '⚙️', x: 540, y: 230, type: 'stage', color: 'var(--accent-purple)' },
  { id: 'ml', label: 'Random Forest', sub: 'Per-pollutant predictor (deployed) · CNN-LSTM validated', icon: '🌲', x: 720, y: 230, type: 'stage', color: 'var(--accent-cyan)' },
];

const OUTPUTS: NodeDef[] = [
  { id: 'aqi', label: 'AQI Maps', sub: 'Surface pollutants → CPCB AQI → daily maps', icon: '🗺️', x: 920, y: 150, type: 'output', color: 'var(--accent-success)' },
  { id: 'hot', label: 'Hotspots', sub: 'PHV / Getis-Ord Gi* / connected-component detection', icon: '🔬', x: 920, y: 310, type: 'output', color: 'var(--accent-danger)' },
];

function edgePath(x1: number, y1: number, x2: number, y2: number) {
  const dx = (x2 - x1) * 0.5;
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

const EDGES = [
  ...INPUTS.map((inp) => ({ id: `edge-${inp.id}`, path: edgePath(160, inp.y, 300, 230), color: inp.color })),
  { id: 'edge-fusion-pre', path: edgePath(420, 230, 480, 230), color: 'var(--accent)' },
  { id: 'edge-pre-ml', path: edgePath(600, 230, 660, 230), color: 'var(--accent-purple)' },
  { id: 'edge-ml-aqi', path: edgePath(780, 230, 860, 150), color: 'var(--accent-success)' },
  { id: 'edge-ml-hot', path: edgePath(780, 230, 860, 310), color: 'var(--accent-danger)' },
];

export function Pipeline() {
  const [active, setActive] = useState<NodeDef | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* SVG Pipeline Graph */}
      <div style={{
        position: 'relative',
        background: 'var(--bg-surface)',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        padding: '1.5rem',
        overflowX: 'auto',
      }}>
        <svg
          viewBox="0 0 1020 460"
          style={{ width: '100%', minWidth: '950px', overflow: 'visible' }}
          role="img"
          aria-label="Interactive data pipeline graph"
        >
          {/* Connection Edges */}
          {EDGES.map((edge) => (
            <g key={edge.id}>
              <path
                d={edge.path}
                fill="none"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="1.5"
              />
              {/* Flowing animated particle */}
              <circle
                r="3"
                fill={edge.color}
                style={{
                  offsetPath: `path('${edge.path}')`,
                  animation: 'flowParticle 3s linear infinite',
                  filter: `drop-shadow(0 0 6px ${edge.color})`,
                } as React.CSSProperties}
              />
            </g>
          ))}

          {/* Input Nodes */}
          {INPUTS.map((node) => {
            const isHovered = active?.id === node.id;
            return (
              <g
                key={node.id}
                onMouseEnter={() => setActive(node)}
                onMouseLeave={() => setActive(null)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isHovered ? 18 : 15}
                  fill="var(--bg-card)"
                  stroke={isHovered ? node.color : 'rgba(255,255,255,0.2)'}
                  strokeWidth={isHovered ? 2.5 : 1.5}
                  style={{ transition: 'all 0.2s', filter: isHovered ? `drop-shadow(0 0 10px ${node.color})` : 'none' }}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fontSize="12"
                >
                  {node.icon}
                </text>
                <text
                  x={node.x - 24}
                  y={node.y + 4}
                  textAnchor="end"
                  className="mono"
                  fontSize="12"
                  fontWeight="600"
                  fill={isHovered ? node.color : 'var(--text-1)'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Stage Nodes */}
          {STAGES.map((node) => {
            const isHovered = active?.id === node.id;
            return (
              <g
                key={node.id}
                onMouseEnter={() => setActive(node)}
                onMouseLeave={() => setActive(null)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={node.x - 60}
                  y={node.y - 20}
                  width="120"
                  height="40"
                  rx="10"
                  fill={isHovered ? `${node.color}22` : 'var(--bg-card)'}
                  stroke={isHovered ? node.color : 'rgba(255,255,255,0.2)'}
                  strokeWidth={isHovered ? 2 : 1}
                  style={{ transition: 'all 0.2s', filter: isHovered ? `drop-shadow(0 0 12px ${node.color})` : 'none' }}
                />
                <text
                  x={node.x - 42}
                  y={node.y + 5}
                  fontSize="13"
                >
                  {node.icon}
                </text>
                <text
                  x={node.x + 4}
                  y={node.y + 4}
                  textAnchor="middle"
                  className="mono"
                  fontSize="11"
                  fontWeight="600"
                  fill={isHovered ? node.color : 'var(--text-1)'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Output Nodes */}
          {OUTPUTS.map((node) => {
            const isHovered = active?.id === node.id;
            return (
              <g
                key={node.id}
                onMouseEnter={() => setActive(node)}
                onMouseLeave={() => setActive(null)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={node.x - 60}
                  y={node.y - 20}
                  width="120"
                  height="40"
                  rx="10"
                  fill={isHovered ? `${node.color}22` : 'var(--bg-card)'}
                  stroke={isHovered ? node.color : 'rgba(255,255,255,0.2)'}
                  strokeWidth={isHovered ? 2 : 1}
                  style={{ transition: 'all 0.2s', filter: isHovered ? `drop-shadow(0 0 12px ${node.color})` : 'none' }}
                />
                <text
                  x={node.x - 42}
                  y={node.y + 5}
                  fontSize="13"
                >
                  {node.icon}
                </text>
                <text
                  x={node.x + 4}
                  y={node.y + 4}
                  textAnchor="middle"
                  className="mono"
                  fontSize="11"
                  fontWeight="600"
                  fill={isHovered ? node.color : 'var(--text-1)'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Hover Inspection Readout */}
      <div style={{
        padding: '0.85rem 1.25rem',
        background: 'var(--bg-card)',
        borderRadius: '12px',
        border: '1px solid var(--border)',
        minHeight: '48px',
        display: 'flex',
        alignItems: 'center',
      }}>
        {active ? (
          <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>
            <span style={{ color: active.color, fontWeight: 600 }}>{active.icon} {active.label}</span>
            {' — '}{active.sub}
          </div>
        ) : (
          <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>
            Hover any node on the pipeline graph to inspect the data stream flow and specification.
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes flowParticle {
          0% { offset-distance: 0%; }
          100% { offset-distance: 100%; }
        }
      `}</style>
    </div>
  );
}
