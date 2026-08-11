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
  'Indo-Gangetic Plain': { level: 'High', contribution: 65, sources: ['Agricultural Burning (45%)', 'Industrial Emissions (30%)', 'Vehicular Pollution (25%)'], color: '#ff2a5f', variant: 'coral' as const },
  'North-East India': { level: 'Moderate', contribution: 15, sources: ['Biomass Burning (50%)', 'Forest Fires (35%)', 'Urban Emissions (15%)'], color: '#ff9e00', variant: 'amber' as const },
  'Central India': { level: 'Moderate', contribution: 10, sources: ['Forest Fires (40%)', 'Industrial Activities (35%)', 'Agricultural Burning (25%)'], color: '#ff9e00', variant: 'amber' as const },
  'Southern India': { level: 'Low', contribution: 10, sources: ['Urban Emissions (50%)', 'Industrial Zones (30%)', 'Biomass Burning (20%)'], color: '#00e676', variant: 'emerald' as const },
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
  { num: '01', label: 'Source Window', desc: 'Identify upwind fire clusters, industrial VOC signals, or urban emissions.', icon: '🔥', color: '#ff2a5f' },
  { num: '02', label: 'Wind Alignment', desc: 'Check whether ERA5 reanalysis wind vectors carry the plume downwind.', icon: '💨', color: '#00f5d4' },
  { num: '03', label: 'Receptor Impact', desc: 'Compare downwind HCHO column and CPCB surface station surge.', icon: '📡', color: '#818cf8' },
];

function CorrelationBarChart() {
  const maxFires = Math.max(...FIRE_CORR.map((d) => d.fires));
  const maxHcho = Math.max(...FIRE_CORR.map((d) => d.hcho));
  const h = 185;

  return (
    <SpotlightCard spotlightColor="rgba(255, 158, 0, 0.15)" borderColor="rgba(255, 158, 0, 0.4)">
      <div style={{ padding: '1.75rem' }}>
        <div className="label" style={{ marginBottom: '1.25rem', color: 'var(--accent-warm)' }}>SEASONAL FIRE–HCHO DYNAMICS</div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'end', height: `${h}px` }}>
          {FIRE_CORR.map((d) => (
            <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              {/* HCHO dot */}
              <div style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: 'var(--accent)',
                marginBottom: `${(d.hcho / maxHcho) * (h - 50)}px`,
                boxShadow: '0 0 10px var(--accent)',
              }} />
              {/* Fire bar */}
              <div style={{
                width: '100%',
                height: `${(d.fires / maxFires) * (h - 50)}px`,
                background: 'linear-gradient(180deg, var(--accent-warm), var(--accent-danger))',
                borderRadius: '6px 6px 0 0',
                minHeight: '4px',
              }} />
              <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-2)' }}>{d.month}</span>
            </div>
          ))}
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <GlassBadge variant="amber">TROPOMI HCHO Column</GlassBadge>
          <GlassBadge variant="coral">PHV Hotspots (Percentage Higher than Vicinity)</GlassBadge>
          <GlassBadge variant="indigo">Getis-Ord Gi* Spatial Statistics</GlassBadge>
        </div>
        <h1 className="heading-lg" style={{ marginTop: '0.65rem' }}>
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
      <SpotlightCard spotlightColor="rgba(255, 158, 0, 0.12)" borderColor="rgba(255, 158, 0, 0.35)" style={{ marginBottom: '1.75rem' }}>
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
                background: `rgba(${i === 2 ? '255, 158, 0' : '0, 245, 212'}, 0.12)`,
                backdropFilter: 'blur(12px)',
                boxShadow: `0 0 30px rgba(${i === 2 ? '255, 158, 0' : '0, 245, 212'}, 0.25)`,
              }}>
                <div className="heading-md" style={{ color: i === 2 ? 'var(--accent-warm)' : 'var(--accent)' }}>{node.label}</div>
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
        <div className="label" style={{ color: 'var(--accent-warm)', marginBottom: '0.5rem' }}>SOURCE ATTRIBUTION</div>
        <h2 className="heading-md">Regional Source Attribution & Fire Dynamics.</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {Object.entries(SOURCE_REGIONS).map(([region, data]) => (
              <SpotlightCard key={region} spotlightColor={`${data.color}20`} borderColor={`${data.color}55`}>
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <h3 className="heading-sm">{region}</h3>
                    <GlassBadge variant={data.variant}>
                      {data.level}
                    </GlassBadge>
                  </div>
                  <div className="metric-bar" style={{ marginTop: '0.85rem' }}>
                    <div className="fill" style={{
                      width: `${data.contribution}%`,
                      background: `linear-gradient(90deg, ${data.color}88, ${data.color})`,
                    }} />
                  </div>
                  <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginTop: '0.45rem' }}>
                    {data.contribution}% contribution
                  </div>
                  <div style={{ marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {data.sources.map((s) => (
                      <GlassBadge key={s} variant="cyan" style={{ fontSize: '0.58rem', padding: '0.2rem 0.55rem' }}>{s}</GlassBadge>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
          <CorrelationBarChart />
        </div>
      </section>

      <div className="section-divider" />

      {/* Transport Analysis */}
      <section style={{ marginBottom: '2.5rem' }}>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>ATMOSPHERIC TRANSPORT</div>
        <h2 className="heading-md">ERA5 Kinematic Back-Trajectories.</h2>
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
