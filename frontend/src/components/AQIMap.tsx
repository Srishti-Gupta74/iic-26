'use client';

import { useEffect, useRef, useState } from 'react';
import { getAqiColor, getAqiLabel } from './StatCard';

interface CityData {
  city: string;
  aqi: number;
  pm25: number;
  status: string;
  lat: number;
  lng: number;
}

const CITIES: CityData[] = [
  { city: 'Delhi', aqi: 376, pm25: 245, status: 'Severe', lat: 28.6139, lng: 77.209 },
  { city: 'Lucknow', aqi: 289, pm25: 198, status: 'Very Poor', lat: 26.8467, lng: 80.9462 },
  { city: 'Patna', aqi: 267, pm25: 185, status: 'Very Poor', lat: 25.5941, lng: 85.1376 },
  { city: 'Kolkata', aqi: 178, pm25: 112, status: 'Moderate', lat: 22.5726, lng: 88.3639 },
  { city: 'Mumbai', aqi: 156, pm25: 89, status: 'Moderate', lat: 19.076, lng: 72.8777 },
  { city: 'Jaipur', aqi: 134, pm25: 78, status: 'Moderate', lat: 26.9124, lng: 75.7873 },
  { city: 'Ahmedabad', aqi: 112, pm25: 68, status: 'Moderate', lat: 23.0225, lng: 72.5714 },
  { city: 'Hyderabad', aqi: 95, pm25: 52, status: 'Satisfactory', lat: 17.385, lng: 78.4867 },
  { city: 'Bengaluru', aqi: 89, pm25: 45, status: 'Satisfactory', lat: 12.9716, lng: 77.5946 },
  { city: 'Chennai', aqi: 76, pm25: 38, status: 'Satisfactory', lat: 13.0827, lng: 80.2707 },
  { city: 'Varanasi', aqi: 234, pm25: 156, status: 'Poor', lat: 25.3176, lng: 82.9739 },
];

export function AQIMap({ height = 480 }: { height?: number }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const [selected, setSelected] = useState<CityData | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const initMap = async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');

      const map = L.map(mapRef.current!, {
        center: [22.5, 79.0],
        zoom: 5,
        zoomControl: true,
        attributionControl: false,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
      }).addTo(map);

      CITIES.forEach((city) => {
        const color = getAqiColor(city.aqi).replace('var(--aqi-', '').replace(')', '');
        const colorMap: Record<string, string> = {
          good: '#009865',
          satisfactory: '#84cf33',
          moderate: '#ffd21f',
          poor: '#f2a93b',
          verypoor: '#ea3324',
          severe: '#9c2e2c',
        };
        const rawColor = colorMap[color] || '#ffd21f';
        const radius = Math.max(12, Math.min(30, city.aqi / 10));

        const marker = L.circleMarker([city.lat, city.lng], {
          radius,
          fillColor: rawColor,
          fillOpacity: 0.7,
          color: rawColor,
          weight: 2,
          opacity: 0.9,
        }).addTo(map);

        marker.bindPopup(`
          <div style="font-family: 'Space Grotesk', sans-serif; padding: 4px 0; min-width: 160px;">
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 6px; color: #334155;">${city.city}</div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #64748b;">AQI</span>
              <span style="font-weight: 700; color: ${rawColor}; font-size: 14px;">${city.aqi}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #64748b;">PM2.5</span>
              <span style="font-size: 12px; color: #334155;">${city.pm25} µg/m³</span>
            </div>
            <div style="
              margin-top: 8px; padding: 3px 8px; border-radius: 4px; text-align: center;
              background: ${rawColor}22; color: ${rawColor};
              font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 500;
              letter-spacing: 0.05em; text-transform: uppercase;
            ">${city.status}</div>
          </div>
        `, { className: 'aqi-popup' });

        marker.on('click', () => setSelected(city));
      });

      mapInstance.current = map;
    };

    initMap();

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <div className="map-container" style={{ height }}>
      <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
      {selected && (
        <div style={{
          position: 'absolute',
          bottom: '1rem',
          left: '1rem',
          right: '1rem',
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(16px)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '0.75rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 1000,
        }}>
          <div>
            <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Selected Station
            </span>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, marginTop: '2px' }}>
              {selected.city}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.5rem' }}>
              {selected.aqi}
            </div>
            <span className="badge accent">{getAqiLabel(selected.aqi)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Trigger hot reload
