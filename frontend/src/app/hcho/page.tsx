'use client';

import React from 'react';
import { StatCard } from '@/components/StatCard';
import { StubbleFireSimulator } from '@/components/StubbleFireSimulator';
import { LiveTelemetryTicker } from '@/components/LiveTelemetryTicker';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { ShinyText } from '@/components/reactbits/ShinyText';
import { GlassBadge } from '@/components/reactbits/GlassBadge';
import { AuroraBackground } from '@/components/reactbits/AuroraBackground';

const SOURCE_REGIONS = {
  'Indo-Gangetic Plain': { level: 'High', contribution: 65, sources: ['Agricultural Burning (45%)', 'Industrial Emissions (30%)', 'Vehicular Pollution (25%)'], color: '#6366f1', variant: 'coral' as const },
  'North-East India': { level: 'Moderate', contribution: 15, sources: ['Biomass Burning (50%)', 'Forest Fires (35%)', 'Urban Emissions (15%)'], color: '#a78bfa', variant: 'amber' as const },
  'Central India': { level: 'Moderate', contribution: 10, sources: ['Forest Fires (40%)', 'Industrial Activities (35%)', 'Agricultural Burning (25%)'], color: '#a78bfa', variant: 'amber' as const },
  'Southern India': { level: 'Low', contribution: 10, sources: ['Urban Emissions (50%)', 'Industrial Zones (30%)', 'Biomass Burning (20%)'], color: '#38bdf8', variant: 'emerald' as const },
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

const TRANSPORT_STEPS = [
  { num: '01', label: 'Source Window', desc: 'Identify upwind fire clusters, industrial VOC signals, or urban emissions.', icon: '', color: '#6366f1' },
  { num: '02', label: 'Wind Alignment', desc: 'Check whether ERA5 reanalysis wind vectors carry the plume downwind.', icon: '', color: '#7c3aed' },
  { num: '03', label: 'Receptor Impact', desc: 'Compare downwind HCHO column and CPCB surface station surge.', icon: '', color: '#818cf8' },
];

function CorrelationBarChart() {
  const [hovered, setHovered] = React.useState<string | null>(null);
  const maxFires = Math.max(...FIRE_CORR.map((d) => d.fires));
  const maxHcho = Math.max(...FIRE_CORR.map((d) => d.hcho));
  const h = 185;

  return (
    <SpotlightCard spotlightColor="rgba(167, 139, 250, 0.15)" borderColor="rgba(167, 139, 250, 0.4)">
      <div style={{ padding: '1.75rem' }}>
        <div className="label" style={{ marginBottom: '1.25rem', color: 'var(--accent-warm)' }}>SEASONAL FIRE–HCHO DYNAMICS</div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'end', height: `${h}px` }}>
          {FIRE_CORR.map((d) => {
            const isHovered = hovered === d.month;
            return (
              <div 
                key={d.month} 
                onMouseEnter={() => setHovered(d.month)}
                onMouseLeave={() => setHovered(null)}
                style={{ 
                  flex: 1, 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'flex-end',
                  alignItems: 'center', 
                  cursor: 'pointer',
                  position: 'relative',
                  transform: isHovered ? 'translateY(-2px)' : 'none',
                  transition: 'all 0.2s',
                  height: '100%'
                }}>
                
                {isHovered && (
                  <div style={{
                    position: 'absolute',
                    top: '-35px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border)',
                    padding: '0.4rem 0.6rem',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    zIndex: 10,
                    pointerEvents: 'none',
                    whiteSpace: 'nowrap',
                    animation: 'fadeIn 0.15s ease-out',
                  }}>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent-warm)' }}>{d.fires} Fires</span>
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent)' }}>{d.hcho} HCHO</span>
                    </div>
                  </div>
                )}

                {/* HCHO dot */}
                <div style={{
                  position: 'absolute',
                  bottom: `calc(20px + ${(d.hcho / maxHcho) * (h - 50)}px - ${isHovered ? 6 : 5}px)`,
                  width: isHovered ? '12px' : '10px',
                  height: isHovered ? '12px' : '10px',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  boxShadow: isHovered ? '0 0 15px var(--accent)' : '0 0 10px var(--accent)',
                  transition: 'all 0.2s',
                  zIndex: 2,
                }} />

                {/* Fire bar */}
                <div style={{
                  width: '100%',
                  height: `${(d.fires / maxFires) * (h - 50)}px`,
                  background: 'linear-gradient(180deg, var(--accent-warm), var(--accent-danger))',
                  borderRadius: '6px 6px 0 0',
                  minHeight: '4px',
                  opacity: hovered && !isHovered ? 0.6 : 1,
                  transition: 'all 0.2s',
                  marginBottom: '8px'
                }} />
                
                {/* Month label */}
                <span className="mono" style={{ 
                  fontSize: '0.68rem', 
                  color: isHovered ? 'var(--text-1)' : 'var(--text-2)',
                  fontWeight: isHovered ? 600 : 400,
                  transition: 'all 0.2s',
                  height: '12px',
                  lineHeight: '12px'
                }}>
                  {d.month}
                </span>
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.25rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ width: '12px', height: '8px', background: 'var(--accent-warm)', borderRadius: '2px', display: 'block' }} />
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-2)' }}>MODIS/VIIRS Fires</span>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ width: '10px', height: '10px', background: 'var(--accent)', borderRadius: '50%', display: 'block' }} />
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-2)' }}>TROPOMI HCHO Column</span>
          </span>
        </div>
        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(4px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    </SpotlightCard>
  );
}

export default function HCHOPage() {
  return (
    <AuroraBackground>
      <LiveTelemetryTicker />

      {/* Header */}
      <div className="page-header">
        
        <h1 className="heading-lg gradient-text" style={{ marginTop: '0.65rem' }}>
          Formaldehyde &{' '}
          <span className="gradient-text-warm">
            <ShinyText text="Biomass Burning." speed={4} />
          </span>
        </h1>
        <p className="body-md" style={{ maxWidth: '650px', marginTop: '0.5rem' }}>
          HCHO is a short-lived VOC oxidation product — fingerprinting biomass burning, crop residue fires, and atmospheric ozone formation regimes.
        </p>
      </div>

      {/* Chemical Reaction Pathway */}
      <SpotlightCard spotlightColor="rgba(167, 139, 250, 0.12)" borderColor="rgba(167, 139, 250, 0.35)" style={{ marginBottom: '1.75rem' }}>
        <div style={{ padding: '2.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2.25rem', flexWrap: 'wrap' }}>
            {[
              { label: 'VOCs', sub: 'Volatile Organics' },
              null,
              { label: 'HCHO', sub: 'Formaldehyde' },
              null,
              { label: 'O₃', sub: 'Ground Ozone' },
            ].map((node, i) => node ? (
              <div key={node.label} style={{
                width: '135px', height: '135px', borderRadius: '50%',
                border: `2px solid ${i === 2 ? 'var(--accent-warm)' : 'var(--accent)'}`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                background: `rgba(${i === 2 ? '167, 139, 250' : '124, 58, 237'}, 0.12)`,
                backdropFilter: 'blur(12px)',
                boxShadow: `0 0 30px rgba(${i === 2 ? '167, 139, 250' : '124, 58, 237'}, 0.25)`,
              }}>
                <div className="heading-md gradient-text" style={{ color: i === 2 ? 'var(--accent-warm)' : 'var(--accent)' }}>{node.label}</div>
                <div className="mono" style={{ fontSize: '0.62rem', color: 'var(--text-3)', textAlign: 'center', maxWidth: '90px' }}>{node.sub}</div>
              </div>
            ) : (
              <svg key={`arrow-${i}`} width="45" height="20" viewBox="0 0 40 20">
                <path d="M0 10 L30 10" stroke="var(--accent-warm)" strokeWidth="2" fill="none" strokeDasharray="4 2" />
                <path d="M28 5 L36 10 L28 15" stroke="var(--accent-warm)" strokeWidth="2" fill="none" />
              </svg>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '1.75rem' }}>
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-2)' }}>
              + OH Radical → HCHO Intermediate → + Sunlight & NOₓ → Ground-Level O₃ Production
            </span>
          </div>
        </div>
      </SpotlightCard>

      {/* Top Stats */}
      <div className="content-grid cols-4" style={{ marginBottom: '1.75rem' }}>
        <StatCard label="PHV Anomalies" value="2.8%" sub="HVA local anomalies" accentColor="var(--accent-warm)" animate={false} />
        <StatCard label="Gi* Significant" value={1102} sub="FDR p<0.05 cells" accentColor="var(--accent)" />
        <StatCard label="Connected Clusters" value={68} sub="Attributed hotspots" accentColor="var(--accent-indigo)" />
        <StatCard label="Fire Pixels Near Path" value={741} sub="150km trajectory radius" accentColor="var(--accent-danger)" />
      </div>

      <div className="section-divider" />

      {/* Plume Advection Simulator */}
      <section>
        <StubbleFireSimulator />
      </section>

      <div className="section-divider" />

      {/* Source Attribution & Fire Correlation */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>SOURCE ATTRIBUTION</div>
        <h2 className="heading-md gradient-text">Regional Source Attribution & Fire Dynamics.</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {Object.entries(SOURCE_REGIONS).map(([region, data], i) => (
              <div key={region} style={{
                position: 'relative',
                padding: '1.25rem 1.25rem 1.25rem 2.5rem',
                borderLeft: `2px solid ${data.color}`,
                background: 'linear-gradient(90deg, rgba(255,255,255,0.02) 0%, transparent 100%)',
                marginBottom: '0.25rem',
                borderTopRightRadius: '8px',
                borderBottomRightRadius: '8px',
              }}>
                {/* Glowing Crosshair Node */}
                <div style={{
                  position: 'absolute', left: '-5px', top: '1.5rem',
                  width: '8px', height: '8px',
                  background: 'var(--bg-base)', border: `2px solid ${data.color}`,
                  borderRadius: '50%', boxShadow: `0 0 10px ${data.color}`
                }} />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <h3 className="heading-sm" style={{ color: 'var(--text-1)', letterSpacing: '0.05em' }}>{region}</h3>
                  <div className="mono" style={{ fontSize: '0.65rem', color: data.color, border: `1px solid ${data.color}40`, padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                    {data.level.toUpperCase()}
                  </div>
                </div>

                {/* Segmented Cyber Meter */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-1)', fontWeight: 700, width: '40px' }}>
                    {data.contribution}%
                  </div>
                  <div style={{ display: 'flex', gap: '2px', flex: 1 }}>
                    {[...Array(20)].map((_, idx) => (
                      <div key={idx} style={{
                        height: '6px', flex: 1,
                        background: idx < (data.contribution / 5) ? data.color : 'rgba(255,255,255,0.05)',
                        boxShadow: idx < (data.contribution / 5) ? `0 0 4px ${data.color}` : 'none',
                        borderRadius: '1px'
                      }} />
                    ))}
                  </div>
                </div>

                {/* Targeting Nodes (Sources) */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {data.sources.map((s) => (
                    <div key={s} className="mono" style={{ 
                      fontSize: '0.6rem', color: 'var(--text-3)',
                      display: 'flex', alignItems: 'center', gap: '0.3rem',
                      background: 'rgba(0,0,0,0.3)', padding: '0.25rem 0.5rem', borderRadius: '3px',
                      border: '1px solid rgba(255,255,255,0.05)'
                    }}>
                      <span style={{ color: data.color }}>■</span> {s.toUpperCase()}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <CorrelationBarChart />
        </div>
      </section>

      <div className="section-divider" />

      {/* Transport Analysis */}
      <section style={{ marginBottom: '2.5rem' }}>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>ATMOSPHERIC TRANSPORT</div>
        <h2 className="heading-md gradient-text">ERA5 Kinematic Back-Trajectories.</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.4rem', marginBottom: '1.5rem' }}>
          Pollution does not remain stationary. Kinematic trajectories trace air parcels backwards to quantify upwind fire intersection.
        </p>

        <div className="content-grid cols-3">
          {TRANSPORT_STEPS.map((s) => (
            <SpotlightCard key={s.label} spotlightColor={`${s.color}20`} borderColor={`${s.color}55`}>
              <div style={{ padding: '1.4rem' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.6rem' }}>{s.icon}</div>
                <div className="mono" style={{ fontSize: '0.74rem', color: s.color, marginBottom: '0.3rem', fontWeight: 600 }}>{s.num}</div>
                <h3 className="heading-sm" style={{ marginBottom: '0.5rem' }}>{s.label}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-2)', lineHeight: 1.55 }}>{s.desc}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </AuroraBackground>
  );
}

