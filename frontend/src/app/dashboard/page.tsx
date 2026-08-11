'use client';

import { StatCard, AqiLegend } from '@/components/StatCard';
import { AQIMap } from '@/components/AQIMap';
import { CityRankings } from '@/components/CityRankings';

const OBSERVATIONS = [
  { key: 'AOD', source: 'INSAT-3D / MAIAC', desc: 'Aerosol optical depth at 550 nm', precision: '1–10 km' },
  { key: 'NO₂', source: 'Sentinel-5P TROPOMI', desc: 'Tropospheric nitrogen dioxide column', precision: '~5.5 km' },
  { key: 'CO', source: 'Sentinel-5P TROPOMI', desc: 'Carbon monoxide total column', precision: '~7 km' },
  { key: 'SO₂', source: 'Sentinel-5P TROPOMI', desc: 'Sulfur dioxide column', precision: '~7 km' },
  { key: 'O₃', source: 'Sentinel-5P TROPOMI', desc: 'Ozone total column', precision: '~7 km' },
  { key: 'HCHO', source: 'Sentinel-5P TROPOMI', desc: 'Formaldehyde tropospheric column', precision: '~5.5 km' },
];

const WEEKLY_TREND = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  cities: [
    { name: 'Delhi', data: [356, 372, 389, 341, 365, 398, 376], color: '#ea3324' },
    { name: 'Mumbai', data: [145, 156, 149, 162, 158, 142, 156], color: '#ffd21f' },
    { name: 'Kolkata', data: [165, 178, 182, 156, 169, 175, 178], color: '#f2a93b' },
    { name: 'Bengaluru', data: [82, 89, 92, 85, 78, 84, 89], color: '#84cf33' },
  ],
};

function MiniChart({ city }: { city: typeof WEEKLY_TREND.cities[0] }) {
  const max = Math.max(...city.data);
  const min = Math.min(...city.data);
  const range = max - min || 1;
  const h = 48;
  const w = 140;
  const points = city.data.map((v, i) => {
    const x = (i / (city.data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 8) - 4;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.75rem 0',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ minWidth: '80px' }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: '0.85rem' }}>{city.name}</div>
        <div className="mono" style={{ fontSize: '0.65rem', color: city.color }}>
          AQI {city.data[city.data.length - 1]}
        </div>
      </div>
      <svg width={w} height={h} style={{ overflow: 'visible' }}>
        <polyline
          points={points}
          fill="none"
          stroke={city.color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {city.data.map((v, i) => {
          const x = (i / (city.data.length - 1)) * w;
          const y = h - ((v - min) / range) * (h - 8) - 4;
          return <circle key={i} cx={x} cy={y} r="2.5" fill={city.color} opacity="0.7" />;
        })}
      </svg>
      <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)', minWidth: '40px', textAlign: 'right' }}>
        avg {Math.round(city.data.reduce((a, b) => a + b) / city.data.length)}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <>
      {/* Page Header */}
      <div className="page-header">
        <div className="label" style={{ color: 'var(--accent)' }}>AQI DASHBOARD</div>
        <h1 className="heading-lg" style={{ marginTop: '0.5rem' }}>India, breathing.</h1>
        <p className="body-md" style={{ maxWidth: '600px', marginTop: '0.5rem' }}>
          Surface AQI field predicted by the Random Forest on the gridded satellite stack,
          validated against 161 CPCB stations. Hover cities on the map for details.
        </p>
      </div>

      {/* Top Stats */}
      <div className="content-grid cols-4" style={{ marginBottom: '1.5rem' }}>
        <StatCard label="National Mean AQI" value={158} sub="Moderate" accentColor="var(--aqi-moderate)" />
        <StatCard label="Worst City" value="Delhi" sub="AQI 376 — Severe" accentColor="var(--aqi-severe)" animate={false} />
        <StatCard label="Stations Validated" value={161} sub="CPCB CAAQMS" accentColor="var(--accent)" />
        <StatCard label="Pollutants Tracked" value={6} sub="PM2.5 PM10 NO₂ SO₂ CO O₃" accentColor="var(--accent-success)" />
      </div>

      {/* Map + Rankings */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div>
          <AQIMap height={520} />
          <div style={{ marginTop: '1rem' }}>
            <AqiLegend />
          </div>
        </div>
        <CityRankings />
      </div>

      <div className="section-divider" />

      {/* Weekly Trend */}
      <section>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>WEEKLY TREND</div>
        <h2 className="heading-md">7-day AQI trajectory.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>
          <div className="frost-card no-hover">
            {WEEKLY_TREND.cities.map((city) => (
              <MiniChart key={city.name} city={city} />
            ))}
          </div>

          {/* Pollutant composition */}
          <div className="frost-card no-hover">
            <div className="label" style={{ marginBottom: '1rem' }}>POLLUTANT COMPOSITION</div>
            {[
              { key: 'PM2.5', pct: 42, color: 'var(--aqi-severe)' },
              { key: 'PM10', pct: 28, color: 'var(--aqi-verypoor)' },
              { key: 'NO₂', pct: 15, color: 'var(--aqi-poor)' },
              { key: 'O₃', pct: 8, color: 'var(--aqi-moderate)' },
              { key: 'CO', pct: 5, color: 'var(--aqi-satisfactory)' },
              { key: 'SO₂', pct: 2, color: 'var(--accent)' },
            ].map((p) => (
              <div key={p.key} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.6rem 0',
                borderBottom: '1px solid var(--border)',
              }}>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-1)', minWidth: '45px' }}>{p.key}</span>
                <div className="metric-bar" style={{ flex: 1 }}>
                  <div className="fill" style={{ width: `${p.pct}%`, background: p.color }} />
                </div>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-3)', minWidth: '30px', textAlign: 'right' }}>
                  {p.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Observation Stack */}
      <section style={{ marginBottom: '2rem' }}>
        <div className="label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>OBSERVATION STACK</div>
        <h2 className="heading-md">What the satellites see.</h2>
        <p className="body-md" style={{ maxWidth: '550px', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
          Each layer is treated as a separate atmospheric signal before it is fused into the AQI prediction.
        </p>
        <div className="content-grid cols-3">
          {OBSERVATIONS.map((obs) => (
            <div key={obs.key} className="frost-card" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <h3 className="heading-sm" style={{ color: 'var(--accent)' }}>{obs.key}</h3>
                <span className="badge accent">{obs.precision}</span>
              </div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginTop: '0.5rem' }}>
                {obs.source}
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-2)', marginTop: '0.5rem', lineHeight: 1.5 }}>
                {obs.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
