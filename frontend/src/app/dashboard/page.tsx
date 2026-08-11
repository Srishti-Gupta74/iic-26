'use client';

import { motion } from 'framer-motion';
import { StatCard, AqiLegend } from '@/components/StatCard';
import { AQIMap } from '@/components/AQIMap';
import { CityRankings } from '@/components/CityRankings';
import { LiveTelemetryTicker } from '@/components/LiveTelemetryTicker';
import { DiurnalDiurnalLineChart } from '@/components/DataCharts';
import { InteractiveAqiCalculator } from '@/components/InteractiveAqiCalculator';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { ShinyText } from '@/components/reactbits/ShinyText';
import { GlassBadge } from '@/components/reactbits/GlassBadge';
import { AuroraBackground } from '@/components/reactbits/AuroraBackground';

const OBSERVATIONS = [
  { key: 'AOD', source: 'INSAT-3D / MAIAC', desc: 'Aerosol optical depth at 550 nm', precision: '1–10 km', color: '#7c3aed', variant: 'cyan' as const },
  { key: 'NO₂', source: 'Sentinel-5P TROPOMI', desc: 'Tropospheric nitrogen dioxide column', precision: '~5.5 km', color: '#818cf8', variant: 'indigo' as const },
  { key: 'CO', source: 'Sentinel-5P TROPOMI', desc: 'Carbon monoxide total column', precision: '~7 km', color: '#a78bfa', variant: 'amber' as const },
  { key: 'SO₂', source: 'Sentinel-5P TROPOMI', desc: 'Sulfur dioxide column', precision: '~7 km', color: '#38bdf8', variant: 'cyan' as const },
  { key: 'O₃', source: 'Sentinel-5P TROPOMI', desc: 'Ozone total column', precision: '~7 km', color: '#06b6d4', variant: 'amber' as const },
  { key: 'HCHO', source: 'Sentinel-5P TROPOMI', desc: 'Formaldehyde tropospheric column', precision: '~5.5 km', color: '#6366f1', variant: 'coral' as const },
];

export default function DashboardPage() {
  return (
    <AuroraBackground>
      <LiveTelemetryTicker />

      {/* Page Header */}
      <div className="page-header">
        <h1 className="heading-lg gradient-text" style={{ marginTop: '0.65rem' }}>
          India Surface AQI{' '}
          <span className="gradient-text">
            <ShinyText text="Telemetry." speed={4} />
          </span>
        </h1>
        <p className="body-md" style={{ maxWidth: '650px', marginTop: '0.5rem' }}>
          Surface AQI field predicted by the Random Forest on the gridded satellite stack,
          validated against 161 CPCB stations. Click or hover any station marker on the map.
        </p>
      </div>

      {/* Top Stats Grid */}
      <div className="content-grid cols-4" style={{ marginBottom: '1.75rem' }}>
        <StatCard label="National Mean AQI" value={158} sub="Moderate category" accentColor="var(--aqi-moderate)" />
        <StatCard label="Worst Station" value="Delhi" sub="AQI 376 — Severe" accentColor="var(--aqi-severe)" animate={false} />
        <StatCard label="Stations Validated" value={161} sub="CPCB CAAQMS Network" accentColor="var(--accent)" />
        <StatCard label="Pollutants Tracked" value={6} sub="PM2.5 PM10 NO₂ SO₂ CO O₃" accentColor="var(--accent-success)" />
      </div>

      {/* Map + City Rankings Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem', marginBottom: '1.75rem' }}>
        <div>
          <AQIMap height={540} />
          <div style={{ marginTop: '1rem' }}>
            <AqiLegend />
          </div>
        </div>
        <CityRankings />
      </div>

      <div className="section-divider" />

      {/* 24-Hour Diurnal Line Chart */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>DIURNAL DYNAMICS</div>
        <h2 className="heading-md gradient-text">24-Hour Pollutant Cycle (Diurnal Curve).</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.4rem', marginBottom: '1.25rem' }}>
          Diurnal variation shows nighttime PM2.5 boundary-layer trapping and afternoon photochemical ozone peaks.
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.01 }}
        >
          <SpotlightCard spotlightColor="rgba(124, 58, 237, 0.12)" borderColor="rgba(124, 58, 237, 0.35)">
            <div style={{ padding: '1.75rem' }}>
              <DiurnalDiurnalLineChart />
            </div>
          </SpotlightCard>
        </motion.div>
      </section>

      <div className="section-divider" />

      {/* Interactive AQI Calculator */}
      <section>
        <InteractiveAqiCalculator />
      </section>

      <div className="section-divider" />

      {/* Observation Stack Cards */}
      <section style={{ marginBottom: '2rem' }}>
        <div className="label" style={{ color: 'var(--accent-indigo)', marginBottom: '0.5rem' }}>MULTISPECTRAL STACK</div>
        <h2 className="heading-md gradient-text">Satellite & Sensor Observation Stream.</h2>
        <p className="body-md" style={{ maxWidth: '580px', marginTop: '0.4rem', marginBottom: '1.25rem' }}>
          Each observation stream is ingested, quality-filtered, and re-registered onto the 1 km India backbone.
        </p>
        <div className="content-grid cols-3">
          {OBSERVATIONS.map((obs, i) => (
            <motion.div
              key={obs.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.03, y: -4 }}
              style={{ cursor: 'pointer' }}
            >
              <SpotlightCard spotlightColor={`${obs.color}20`} borderColor={`${obs.color}55`}>
                <div style={{ padding: '1.4rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 className="heading-sm" style={{ color: obs.color }}>{obs.key}</h3>
                    <GlassBadge variant={obs.variant}>
                      {obs.precision}
                    </GlassBadge>
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-3)', marginTop: '0.6rem' }}>
                    {obs.source}
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-2)', marginTop: '0.6rem', lineHeight: 1.5 }}>
                    {obs.desc}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>
    </AuroraBackground>
  );
}
