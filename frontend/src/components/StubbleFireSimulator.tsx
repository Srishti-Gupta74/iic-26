'use client';

import React, { useState } from 'react';

export function StubbleFireSimulator() {
  const [dayLag, setDayLag] = useState(2); // Day 0 to 5
  const [fireIntensity, setFireIntensity] = useState(75); // % intensity
  const [windAngle, setWindAngle] = useState(315); // NW wind (315deg)

  // Simulation calculations
  const plumeSpread = Math.min(100, dayLag * 18 + (fireIntensity / 100) * 20);
  const receptorImpact = Math.min(450, 120 + dayLag * 55 + (fireIntensity / 100) * 80);
  const hchoEnhancement = (3.2 + dayLag * 0.8 * (fireIntensity / 100)).toFixed(1);

  return (
    <div className="frost-card no-hover" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <div className="label" style={{ color: 'var(--accent-warm)' }}>PLUME ADVECTION SIMULATOR</div>
          <h3 className="heading-sm" style={{ marginTop: '0.2rem' }}>Indo-Gangetic Transport & Fire Impact</h3>
        </div>
        <span className="badge warm">
          Day {dayLag} Transport Horizon
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }} className="mono">
              <span style={{ fontSize: '0.75rem', color: 'var(--text-1)' }}>Advection Time-Lag (Days)</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>Day {dayLag} ({dayLag * 24} Hours)</span>
            </div>
            <input
              type="range" min={0} max={5} step={1} value={dayLag}
              onChange={(e) => setDayLag(Number(e.target.value))}
              style={{
                width: '100%', height: '6px', borderRadius: '3px', appearance: 'none',
                background: `linear-gradient(90deg, var(--accent) 0%, var(--accent-purple) ${(dayLag / 5) * 100}%, var(--border) 0%)`,
                outline: 'none', cursor: 'pointer',
              }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }} className="mono">
              <span style={{ fontSize: '0.75rem', color: 'var(--text-1)' }}>Fire Pixel Density (VIIRS FRP)</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-warm)' }}>{fireIntensity}% Density ({Math.round(fireIntensity * 10)} Fires)</span>
            </div>
            <input
              type="range" min={10} max={100} value={fireIntensity}
              onChange={(e) => setFireIntensity(Number(e.target.value))}
              style={{
                width: '100%', height: '6px', borderRadius: '3px', appearance: 'none',
                background: `linear-gradient(90deg, var(--accent-warm) 0%, var(--accent-danger) ${fireIntensity}%, var(--border) 0%)`,
                outline: 'none', cursor: 'pointer',
              }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }} className="mono">
              <span style={{ fontSize: '0.75rem', color: 'var(--text-1)' }}>ERA5 Wind Direction Vector</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>North-West ({windAngle}°)</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[
                { label: 'NW → SE (Standard)', angle: 315 },
                { label: 'W → E (Zonal)', angle: 270 },
                { label: 'N → S (Northerly)', angle: 360 },
              ].map((w) => (
                <button
                  key={w.angle}
                  onClick={() => setWindAngle(w.angle)}
                  style={{
                    flex: 1, padding: '0.35rem 0.5rem', borderRadius: '8px',
                    background: windAngle === w.angle ? 'var(--accent-dim)' : 'var(--bg-card)',
                    border: `1px solid ${windAngle === w.angle ? 'var(--accent)' : 'var(--border)'}`,
                    color: windAngle === w.angle ? 'var(--accent)' : 'var(--text-2)',
                    fontFamily: 'var(--font-mono)', fontSize: '0.65rem', cursor: 'pointer',
                  }}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Simulation Display */}
        <div style={{
          padding: '1.25rem',
          background: 'var(--bg-surface)',
          borderRadius: '14px',
          border: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label" style={{ fontSize: '0.62rem' }}>SIMULATED RECEPTOR SIGNAL</span>
            <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--accent-warm)' }}>
              Delhi Receptor Target
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', margin: '1rem 0' }}>
            <div style={{ textAlign: 'center', padding: '0.5rem', background: 'var(--bg-primary)', borderRadius: '8px' }}>
              <div className="label" style={{ fontSize: '0.55rem' }}>PLUME REACH</div>
              <div className="heading-md" style={{ color: 'var(--accent)', fontSize: '1.2rem', marginTop: '2px' }}>
                {plumeSpread}%
              </div>
            </div>
            <div style={{ textAlign: 'center', padding: '0.5rem', background: 'var(--bg-primary)', borderRadius: '8px' }}>
              <div className="label" style={{ fontSize: '0.55rem' }}>HCHO COLUMN</div>
              <div className="heading-md" style={{ color: 'var(--accent-warm)', fontSize: '1.2rem', marginTop: '2px' }}>
                {hchoEnhancement}
              </div>
            </div>
            <div style={{ textAlign: 'center', padding: '0.5rem', background: 'var(--bg-primary)', borderRadius: '8px' }}>
              <div className="label" style={{ fontSize: '0.55rem' }}>DELHI AQI</div>
              <div className="heading-md" style={{ color: 'var(--accent-danger)', fontSize: '1.2rem', marginTop: '2px' }}>
                {Math.round(receptorImpact)}
              </div>
            </div>
          </div>

          {/* Advection Bar Animation */}
          <div>
            <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)', marginBottom: '4px', display: 'flex', justifyContent: 'space-between' }}>
              <span>Punjab Source</span>
              <span>Haryana</span>
              <span>Delhi Receptor</span>
            </div>
            <div className="metric-bar">
              <div
                className="fill"
                style={{
                  width: `${plumeSpread}%`,
                  background: 'linear-gradient(90deg, var(--accent-warm), var(--accent-danger))',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
