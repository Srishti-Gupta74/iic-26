'use client';

import { getAqiColor, getAqiLabel } from './StatCard';

interface CityData {
  city: string;
  aqi: number;
  pm25: number;
  status: string;
}

const CITIES: CityData[] = [
  { city: 'Delhi', aqi: 376, pm25: 245, status: 'Severe' },
  { city: 'Lucknow', aqi: 289, pm25: 198, status: 'Very Poor' },
  { city: 'Patna', aqi: 267, pm25: 185, status: 'Very Poor' },
  { city: 'Varanasi', aqi: 234, pm25: 156, status: 'Poor' },
  { city: 'Kolkata', aqi: 178, pm25: 112, status: 'Moderate' },
  { city: 'Mumbai', aqi: 156, pm25: 89, status: 'Moderate' },
  { city: 'Jaipur', aqi: 134, pm25: 78, status: 'Moderate' },
  { city: 'Ahmedabad', aqi: 112, pm25: 68, status: 'Moderate' },
  { city: 'Hyderabad', aqi: 95, pm25: 52, status: 'Satisfactory' },
  { city: 'Bengaluru', aqi: 89, pm25: 45, status: 'Satisfactory' },
  { city: 'Chennai', aqi: 76, pm25: 38, status: 'Satisfactory' },
];

const COLOR_MAP: Record<string, string> = {
  good: '#009865',
  satisfactory: '#84cf33',
  moderate: '#ffd21f',
  poor: '#f2a93b',
  verypoor: '#ea3324',
  severe: '#9c2e2c',
};

function resolveColor(aqi: number): string {
  const key = getAqiColor(aqi).replace('var(--aqi-', '').replace(')', '');
  return COLOR_MAP[key] || '#ffd21f';
}

export function CityRankings() {
  return (
    <div className="frost-card no-hover" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{
        padding: '1rem 1.25rem',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <div className="heading-sm" style={{ fontSize: '1rem' }}>City AQI Rankings</div>
          <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)', marginTop: '2px' }}>
            12 major Indian cities · Post-monsoon
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <div className="pulse-dot" />
          <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            LIVE
          </span>
        </div>
      </div>

      <div style={{ maxHeight: '480px', overflowY: 'auto' }}>
        {CITIES.map((city, i) => {
          const color = resolveColor(city.aqi);
          return (
            <div key={city.city} style={{
              display: 'grid',
              gridTemplateColumns: '24px 1fr auto',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1.25rem',
              borderBottom: '1px solid var(--border)',
              transition: 'background 0.15s',
              cursor: 'default',
            }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-card-hover)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-3)', textAlign: 'center' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: '0.9rem' }}>
                  {city.city}
                </div>
                <div style={{ marginTop: '4px' }}>
                  <div className="metric-bar" style={{ width: '100%' }}>
                    <div className="fill" style={{
                      width: `${Math.min(100, (city.aqi / 500) * 100)}%`,
                      background: `linear-gradient(90deg, ${color}88, ${color})`,
                    }} />
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  color,
                }}>{city.aqi}</div>
                <div className="mono" style={{ fontSize: '0.6rem', color: 'var(--text-3)', marginTop: '2px' }}>
                  PM2.5: {city.pm25}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
