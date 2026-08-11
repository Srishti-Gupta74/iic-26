'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Pipeline } from '@/components/Pipeline';
import { NeuralNetworkViz } from '@/components/NeuralNetworkViz';
import { NeuralPlayground } from '@/components/NeuralPlayground';
import { ModelValidationChart } from '@/components/DataCharts';
import { LiveTelemetryTicker } from '@/components/LiveTelemetryTicker';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { ShinyText } from '@/components/reactbits/ShinyText';
import { GlassBadge } from '@/components/reactbits/GlassBadge';
import { AuroraBackground } from '@/components/reactbits/AuroraBackground';

const VALIDATION = [
  { pollutant: 'PM2.5', randomR2: 0.53, spatialR2: 0.03, rmse: '60 µg/m³' },
  { pollutant: 'PM10', randomR2: 0.58, spatialR2: 0.02, rmse: '92 µg/m³' },
  { pollutant: 'NO₂', randomR2: 0.71, spatialR2: -0.15, rmse: '—' },
  { pollutant: 'O₃', randomR2: 0.66, spatialR2: 0.05, rmse: '—' },
  { pollutant: 'SO₂', randomR2: 0.46, spatialR2: -0.96, rmse: '—' },
  { pollutant: 'CO', randomR2: 0.69, spatialR2: 0.19, rmse: '—' },
];

const INSIGHTS = [
  { big: 'The Indo-Gangetic Plain is a persistent reactive corridor.', small: 'Highest sustained AQI & HCHO, year on year.' },
  { big: 'Stubble burning prints onto the air within days.', small: 'Oct–Nov fire peaks track HCHO and PM2.5 surges.' },
  { big: 'Hotspots are stable, not random.', small: 'PHV / Gi* / DBSCAN agree across 2019–2022.' },
  { big: 'Transport links source and city.', small: 'Punjab fires reach Delhi\'s boundary layer in 36–48h.' },
];

const DATA_SOURCES = [
  { name: 'INSAT-3D Imager L2B', variable: 'AOD at 550 nm', resolution: '10 km, 30-min', source: 'MOSDAC (ISRO/SAC)', variant: 'cyan' as const },
  { name: 'Sentinel-5P TROPOMI', variable: 'NO₂, SO₂, CO, O₃, HCHO', resolution: '~5.5 km', source: 'GEE Copernicus', variant: 'indigo' as const },
  { name: 'CPCB CAAQMS', variable: 'PM2.5, PM10, NO₂, SO₂, O₃, CO', resolution: 'Station-level', source: 'CPCB / OpenAQ', variant: 'emerald' as const },
  { name: 'ERA5 / ERA5-Land', variable: 'T2m, wind, precip, BLH', resolution: '0.1–0.25°', source: 'ECMWF / CDS', variant: 'indigo' as const },
  { name: 'MODIS Active Fire', variable: 'FireMask, MaxFRP', resolution: '1 km', source: 'GEE MODIS', variant: 'amber' as const },
  { name: 'VIIRS Active Fire', variable: 'FRP, confidence', resolution: '375 m', source: 'NASA FIRMS', variant: 'coral' as const },
];

export default function MethodologyPage() {
  return (
    <AuroraBackground>
      <LiveTelemetryTicker />

      {/* Header */}
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <GlassBadge variant="cyan">Dual Cross-Validation</GlassBadge>
          <GlassBadge variant="indigo">Random-CV vs Spatial-CV</GlassBadge>
          <GlassBadge variant="emerald">161 CPCB Stations</GlassBadge>
        </div>
        <h1 className="heading-lg gradient-text" style={{ marginTop: '0.65rem' }}>
          Scientific{' '}
          <span className="gradient-text">
            <ShinyText text="Methodology & Models." speed={4} />
          </span>
        </h1>
        <p className="body-md" style={{ maxWidth: '650px', marginTop: '0.5rem' }}>
          Six satellite observation streams quality-screened, gridded and converted into surface AQI maps and HCHO anomaly layers.
        </p>
      </div>

      {/* Pipeline Visualization */}
      <section>
        <div className="label" style={{ color: 'var(--accent-indigo)', marginBottom: '0.5rem' }}>DATA PIPELINE</div>
        <h2 className="heading-md gradient-text-indigo" style={{ paddingBottom: '0.2rem' }}>The complete data flow.</h2>
        <div style={{ marginTop: '1.25rem' }}>
          <Pipeline />
        </div>
      </section>

      <div className="section-divider" />

      {/* Interactive Neural Network Playground */}
      <section>
        <div className="label" style={{ color: 'var(--accent-indigo)' }}>INTERACTIVE NEURAL SIMULATOR</div>
        <h2 className="heading-md gradient-text-indigo" style={{ paddingBottom: '0.2rem' }}>Live Neural Network Simulator.</h2>
        <p className="body-md" style={{ maxWidth: '680px', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
          Simulate a real-time Multi-Layer Perceptron (MLP) neural network right in your browser!
          Toggle input features (X₁, X₂, X₁², X₂², sin(X₁)), modify hidden layer topology, adjust learning rate, and watch the 2D decision boundary train live.
        </p>
        <NeuralPlayground />
      </section>

      <div className="section-divider" />

      {/* Deep Learning Architecture */}
      <section>
        <div className="label" style={{ color: 'var(--accent-indigo)', marginBottom: '0.5rem' }}>DEEP LEARNING ARCHITECTURE</div>
        <h2 className="heading-md gradient-text-indigo" style={{ paddingBottom: '0.2rem' }}>Interactive CNN-LSTM Network Visualizer.</h2>
        <p className="body-md" style={{ maxWidth: '650px', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
          Explore the 4-stage deep spatiotemporal neural network designed for satellite grid regression.
          Click any layer node to inspect tensor shapes, mathematical formulations, and parameter counts.
        </p>
        <SpotlightCard spotlightColor="rgba(124, 58, 237, 0.15)" borderColor="rgba(124, 58, 237, 0.35)">
          <div style={{ padding: '1.75rem' }}>
            <NeuralNetworkViz />
          </div>
        </SpotlightCard>
      </section>

      <div className="section-divider" />

      {/* Data Sources Table */}
      <section>
        <div className="label" style={{ color: 'var(--accent-indigo)', marginBottom: '0.5rem' }}>DATA SOURCES</div>
        <h2 className="heading-md gradient-text-indigo" style={{ paddingBottom: '0.2rem' }}>Six satellite + ground streams.</h2>

        <SpotlightCard spotlightColor="rgba(124, 58, 237, 0.1)" borderColor="rgba(124, 58, 237, 0.3)" style={{ marginTop: '1.25rem' }}>
          <div style={{ overflow: 'hidden' }}>
            {/* Table header */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1.3fr 0.8fr 1fr',
              gap: '1rem',
              padding: '0.85rem 1.4rem',
              borderBottom: '1px solid var(--glass-border)',
              background: 'rgba(255, 255, 255, 0.85)',
            }}>
              {['Dataset', 'Variable', 'Resolution', 'Source'].map((h) => (
                <span key={h} className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {h}
                </span>
              ))}
            </div>
            {DATA_SOURCES.map((ds, i) => (
              <motion.div 
                key={ds.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
                whileHover={{ backgroundColor: 'rgba(124, 58, 237, 0.06)', x: 4 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.2fr 1.3fr 0.8fr 1fr',
                  gap: '1rem',
                  padding: '0.85rem 1.4rem',
                  borderBottom: '1px solid var(--glass-border)',
                  alignItems: 'center',
                  cursor: 'default'
                }}
              >
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.88rem' }}>{ds.name}</span>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-2)' }}>{ds.variable}</span>
                <GlassBadge variant={ds.variant}>{ds.resolution}</GlassBadge>
                <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-3)' }}>{ds.source}</span>
              </motion.div>
            ))}
          </div>
        </SpotlightCard>
      </section>

      <div className="section-divider" />

      {/* Model Validation & Performance Comparison Chart */}
      <section>
        <div className="label" style={{ color: 'var(--accent-indigo)', marginBottom: '0.5rem' }}>MODEL PERFORMANCE</div>
        <h2 className="heading-md gradient-text-indigo" style={{ paddingBottom: '0.2rem' }}>Dual Cross-Validation Benchmark Chart.</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.4rem', marginBottom: '1.5rem' }}>
          Comparing Random Forest baseline, CNN-LSTM deep learner, and spatial CV leave-station-out extrapolation floor across pollutants.
        </p>

        <SpotlightCard spotlightColor="rgba(99, 102, 241, 0.15)" borderColor="rgba(99, 102, 241, 0.35)" style={{ marginBottom: '1.5rem' }}>
          <div style={{ padding: '1.75rem' }}>
            <ModelValidationChart />
          </div>
        </SpotlightCard>

        {/* Validation Table */}
        <SpotlightCard spotlightColor="rgba(124, 58, 237, 0.1)" borderColor="rgba(124, 58, 237, 0.3)">
          <div style={{ overflow: 'hidden' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr 1fr',
              gap: '1rem',
              padding: '0.85rem 1.4rem',
              borderBottom: '1px solid var(--glass-border)',
              background: 'rgba(255, 255, 255, 0.85)',
            }}>
              {['Pollutant', 'Random-CV R²', 'Spatial-CV R²', 'RMSE'].map((h) => (
                <span key={h} className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {h}
                </span>
              ))}
            </div>
            {VALIDATION.map((v, i) => (
              <motion.div 
                key={v.pollutant}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
                whileHover={{ backgroundColor: 'rgba(124, 58, 237, 0.06)', x: 4 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr 1fr',
                  gap: '1rem',
                  padding: '0.85rem 1.4rem',
                  borderBottom: '1px solid var(--glass-border)',
                  alignItems: 'center',
                  cursor: 'default'
                }}
              >
                <span className="heading-sm" style={{ color: 'var(--accent)', fontSize: '0.95rem' }}>{v.pollutant}</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: v.randomR2 >= 0.6 ? 'var(--accent-success)' : 'var(--text-1)' }}>
                  {v.randomR2.toFixed(2)}
                </span>
                <span style={{
                  fontFamily: 'var(--font-heading)', fontWeight: 700,
                  color: v.spatialR2 < 0 ? 'var(--accent-danger)' : v.spatialR2 < 0.1 ? 'var(--accent-warm)' : 'var(--accent-success)',
                }}>
                  {v.spatialR2.toFixed(2)}
                </span>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-3)' }}>{v.rmse}</span>
              </motion.div>
            ))}
          </div>
        </SpotlightCard>
      </section>

      <div className="section-divider" />

      {/* Research Insights */}
      <section style={{ marginBottom: '2.5rem' }}>
        <div className="label" style={{ color: 'var(--accent-indigo)', marginBottom: '0.5rem' }}>DISCOVERIES</div>
        <h2 className="heading-md gradient-text-indigo" style={{ paddingBottom: '0.2rem' }}>What the data revealed.</h2>

        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {INSIGHTS.map((insight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.12, duration: 0.4, ease: 'easeOut' }}
              whileHover={{ scale: 1.015, x: 8 }}
              style={{ cursor: 'pointer' }}
            >
              <SpotlightCard spotlightColor="rgba(124, 58, 237, 0.15)" borderColor="rgba(124, 58, 237, 0.35)">
                <div style={{ padding: '1.4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 className="heading-md gradient-text" style={{ lineHeight: 1.3 }}>{insight.big}</h3>
                    <p className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginTop: '0.5rem' }}>
                      {insight.small}
                    </p>
                  </div>
                  <div style={{ 
                    opacity: 0.5, 
                    fontSize: '1.25rem', 
                    color: 'var(--accent-indigo)', 
                    marginLeft: '1rem',
                    flexShrink: 0,
                    transition: 'opacity 0.2s'
                  }}>
                    →
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>
    </AuroraBackground>
  );
}

