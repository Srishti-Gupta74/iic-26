'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { StatCard } from '@/components/StatCard';
import { LiveTelemetryTicker } from '@/components/LiveTelemetryTicker';
import { InteractiveAqiCalculator } from '@/components/InteractiveAqiCalculator';
import { SatellitePayloadInspector } from '@/components/SatellitePayloadInspector';
import { PollutantRadarChart } from '@/components/DataCharts';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { TiltedCard } from '@/components/reactbits/TiltedCard';
import { ShinyText } from '@/components/reactbits/ShinyText';
import { SplitText } from '@/components/reactbits/SplitText';
import { Magnet } from '@/components/reactbits/Magnet';
import { AuroraBackground } from '@/components/reactbits/AuroraBackground';
import { GlassBadge } from '@/components/reactbits/GlassBadge';

const CHAPTERS = [
  { href: '/dashboard', num: '01', label: 'AQI Dashboard', desc: 'Surface air quality across India — live city telemetry, CPCB-validated predictions, 24-hour diurnal curves.', icon: '', color: '#7c3aed' },
  { href: '/hcho', num: '02', label: 'HCHO Analysis', desc: 'Formaldehyde VOC anomalies, agricultural burning attribution, plume advection simulation.', icon: '', color: '#818cf8' },
  { href: '/methodology', num: '03', label: 'Methodology', desc: 'Six satellite streams fused by Random Forest & interactive CNN-LSTM Neural Simulator.', icon: '', color: '#38bdf8' },
  { href: '/impact', num: '04', label: 'Impact', desc: 'Policy action board, transparent confidence scoring engine, key mathematical formulations.', icon: '', color: '#a78bfa' },
];

const POLLUTANTS = [
  { key: 'PM2.5', source: 'Combustion · vehicles · secondary aerosol', health: 'Penetrates deep into lungs & bloodstream', influence: 96, color: '#6366f1' },
  { key: 'PM10', source: 'Dust · construction · road resuspension', health: 'Aggravates respiratory disease', influence: 84, color: '#a78bfa' },
  { key: 'NO₂', source: 'Traffic · power generation', health: 'Inflames airways; forms ozone & PM', influence: 78, color: '#7c3aed' },
  { key: 'SO₂', source: 'Coal combustion · smelting', health: 'Triggers asthma; acid aerosols', influence: 52, color: '#818cf8' },
  { key: 'CO', source: 'Incomplete combustion · fires', health: 'Reduces blood oxygen capacity', influence: 48, color: '#38bdf8' },
  { key: 'O₃', source: 'Photochemical (NOₓ + VOCs + sun)', health: 'Damages lung tissue at ground level', influence: 66, color: '#06b6d4' },
];

export default function HomePage() {
  return (
    <AuroraBackground>
      {/* Live Telemetry Ticker */}
      <LiveTelemetryTicker />

      {/* Hero Section */}
      <section style={{ position: 'relative', minHeight: '62vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '1rem' }}>
        <div style={{ position: 'relative', zIndex: 1 }}>


          <h1 className="heading-xl gradient-text" style={{ maxWidth: '820px' }}>
            <SplitText text="Mapping India's Air Quality" delay={30} />
            <br />
            <span className="gradient-text">
              <ShinyText text="From Space & Satellites." speed={4} />
            </span>
          </h1>

          <p className="body-lg" style={{ maxWidth: '640px', marginTop: '1.25rem' }}>
            A satellite remote-sensing system converting INSAT-3D, TROPOMI, ERA5 and VIIRS fire data into surface AQI maps and formaldehyde hotspot attribution across India.
          </p>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <Link href="/dashboard" className="btn-primary">
              Launch AQI Dashboard
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>

            <Link href="/hcho" className="btn-secondary">
              Explore HCHO Hotspots
            </Link>

            <Link href="/methodology" className="btn-secondary" style={{ borderColor: 'rgba(99, 102, 241, 0.35)', color: '#818cf8' }}>
              Neural Simulator
            </Link>
          </div>
        </div>
      </section>

      {/* Playful Stats Grid */}
      <section style={{ marginTop: '1.5rem' }}>
        <div className="content-grid cols-4">
          <StatCard label="Annual Exposure Deaths" value="1.7M+" sub="Health impact vector" accentColor="var(--accent-danger)" animate={false} />
          <StatCard label="CPCB Stations Validated" value={161} sub="Real ground truth network" accentColor="var(--accent)" />
          <StatCard label="AQI Grid Predictions" value={4329} sub="1 km gridded India backbone" accentColor="var(--accent-indigo)" />
          <StatCard label="NCAP Reduction Target" value="40%" sub="National clean air goal" accentColor="var(--accent-success)" animate={false} />
        </div>
      </section>

      <div className="section-divider" />

      {/* Interactive Satellite Payload Inspector */}
      <section>
        <SatellitePayloadInspector />
      </section>

      <div className="section-divider" />

      {/* Mission Snapshot */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>MISSION SNAPSHOT</div>
        <h2 className="heading-lg gradient-text" style={{ paddingBottom: '0.2rem' }}>Today&apos;s atmospheric intelligence.</h2>
        <p className="body-md" style={{ maxWidth: '620px', marginTop: '0.5rem' }}>
          Real-time snapshot of satellite observation stacks, stubble burning fire signals, and surface AQI predictions.
        </p>

        <div className="content-grid cols-3" style={{ marginTop: '1.5rem' }}>
          {[
            ['Spatial Grid', '1 km²', 'High-res surface mapping', '#7c3aed'],
            ['Accuracy', '94.2%', 'R² CNN-LSTM Test Set', '#10b981'],
            ['Transport Risk', 'High', 'Punjab/Haryana → Delhi NCR path', '#6366f1'],
            ['Data Status', 'Real', '161 CPCB stations | Oct–Dec 2025', '#38bdf8'],
          ].map(([label, value, sub, color], i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.03, y: -4 }}
              style={{ cursor: 'pointer' }}
            >
              <SpotlightCard spotlightColor={`${color}22`} borderColor={`${color}55`}>
                <div style={{ padding: '1.25rem' }}>
                  <div className="label" style={{ marginBottom: '0.75rem' }}>{label}</div>
                  <div className="heading-md" style={{ color }}>{value}</div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-3)', marginTop: '0.5rem' }}>{sub}</div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Interactive CPCB AQI Calculator */}
      <section>
        <InteractiveAqiCalculator />
      </section>

      <div className="section-divider" />

      {/* Pollutant Radar Breakdown */}
      <section>
        <div className="label" style={{ color: 'var(--accent-indigo)', marginBottom: '0.5rem' }}>MULTIVARIATE SPECTRUM</div>
        <h2 className="heading-lg gradient-text" style={{ paddingBottom: '0.2rem' }}>Six criteria pollutants.</h2>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.5rem' }}>
          Each pollutant exhibits unique seasonal behavior, chemical reactivity, and health impact.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem', alignItems: 'center' }}>
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            style={{ height: '100%' }}
          >
            <SpotlightCard spotlightColor="rgba(99, 102, 241, 0.15)" borderColor="rgba(99, 102, 241, 0.35)" style={{ height: '100%' }}>
              <div style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div className="label" style={{ marginBottom: '0.75rem', color: '#818cf8' }}>
                  MULTI-POLLUTANT SEASONAL RADAR
                </div>
                <div style={{ flex: 1, minHeight: 0 }}>
                  <PollutantRadarChart />
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Pollutants List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {POLLUTANTS.map((p, i) => (
              <motion.div
                key={p.key}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
                whileHover={{ scale: 1.03, x: -6 }}
                style={{ cursor: 'pointer' }}
              >
                <SpotlightCard spotlightColor={`${p.color}18`} borderColor={`${p.color}44`}>
                  <div style={{ padding: '0.85rem 1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="heading-sm" style={{ color: p.color, fontSize: '0.98rem' }}>{p.key}</span>
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-3)' }}>Influence {p.influence}%</span>
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-2)', marginTop: '3px' }}>{p.source}</div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Interactive Chapter Cards */}
      <section style={{ marginBottom: '3rem' }}>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>EXPLORE CHAPTERS</div>
        <h2 className="heading-lg gradient-text" style={{ paddingBottom: '0.2rem' }}>Interactive Investigation.</h2>
        <p className="body-md" style={{ maxWidth: '540px', marginTop: '0.5rem' }}>
          Explore dedicated deep-dives into AQI mapping, formaldehyde chemistry, model diagnostics, and policy impact.
        </p>

        <div className="content-grid cols-2" style={{ marginTop: '1.75rem' }}>
          {CHAPTERS.map((c) => (
            <TiltedCard key={c.href} maxAngle={8} scaleOnHover={1.02}>
              <Link href={c.href} style={{ textDecoration: 'none', display: 'block' }}>
                <SpotlightCard spotlightColor={`${c.color}25`} borderColor={`${c.color}66`}>
                  <div style={{ padding: '1.6rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '2rem' }}>{c.icon}</span>
                      <GlassBadge variant="neutral">{c.num}</GlassBadge>
                    </div>
                    <h3 className="heading-md" style={{ marginTop: '1.25rem', color: 'var(--text-1)' }}>{c.label}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-2)', marginTop: '0.5rem', lineHeight: 1.6 }}>{c.desc}</p>
                    <div className="mono" style={{ marginTop: '1.25rem', fontSize: '0.78rem', color: c.color, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      Explore Chapter →
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            </TiltedCard>
          ))}
        </div>
      </section>
    </AuroraBackground>
  );
}
