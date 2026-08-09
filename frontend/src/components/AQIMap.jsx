import React, { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.heat';
import { MapPin } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import { aqiData, cityCoords, getAQIColor, getAQIStatus } from '../data/mockData';

// Fix Leaflet's default icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow
});
L.Marker.prototype.options.icon = DefaultIcon;

function HeatmapLayer({ points }) {
  const map = useMap();

  useEffect(() => {
    if (!points || points.length === 0) return;
    
    const heat = L.heatLayer(points, {
      radius: 35,
      blur: 25,
      maxZoom: 10,
      gradient: {
        0.2: '#10B981', // Good
        0.4: '#F59E0B', // Moderate
        0.6: '#F97316', // Poor
        0.8: '#EF4444', // Very Poor
        1.0: '#7C2D12', // Severe
      },
    }).addTo(map);

    return () => {
      map.removeLayer(heat);
    };
  }, [map, points]);

  return null;
}

export default function AQIMap() {
  const center = [20.5937, 78.9629];
  const zoom = 5;

  const heatPoints = aqiData.map((city) => {
    const coords = cityCoords[city.city];
    if (!coords) return null;
    const intensity = Math.min(city.aqi / 500, 1);
    return [coords.lat, coords.lng, intensity];
  }).filter(Boolean);

  const getMarkerColor = (aqi) => {
    if (aqi <= 50) return '#10B981';
    if (aqi <= 100) return '#F59E0B';
    if (aqi <= 200) return '#F97316';
    if (aqi <= 300) return '#EF4444';
    return '#7C2D12';
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-2 mb-6">
        <MapPin className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-800">Interactive AQI Heatmap</h3>
      </div>
      
      <div className="w-full h-[450px] rounded-lg overflow-hidden border border-gray-200 z-0">
        <MapContainer center={center} zoom={zoom} scrollWheelZoom={true} className="w-full h-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <HeatmapLayer points={heatPoints} />
          
          {aqiData.map((city) => {
            const coords = cityCoords[city.city];
            if (!coords) return null;
            
            const color = getMarkerColor(city.aqi);
            
            return (
              <CircleMarker
                key={city.city}
                center={[coords.lat, coords.lng]}
                radius={Math.max(city.aqi / 20, 8)}
                pathOptions={{
                  fillColor: color,
                  fillOpacity: 0.7,
                  color: '#ffffff',
                  weight: 2,
                }}
              >
                <Popup>
                  <div className="text-center p-1">
                    <h4 className="font-bold text-gray-800 text-lg mb-1">{city.city}</h4>
                    <div className="text-2xl font-black mb-1" style={{ color }}>{city.aqi}</div>
                    <div className="text-sm font-semibold mb-2" style={{ color }}>
                      {getAQIStatus(city.aqi)}
                    </div>
                    <div className="text-sm text-gray-600 border-t pt-2 mt-2">
                      PM2.5: <span className="font-semibold">{city.pm25} µg/m³</span>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}
