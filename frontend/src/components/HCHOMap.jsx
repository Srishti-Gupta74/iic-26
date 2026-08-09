import React, { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';
import { MapPin } from 'lucide-react';
import { getHCHOHotspots } from '../data/mockData';

function HeatmapLayer({ points }) {
  const map = useMap();
  useEffect(() => {
    const heat = L.heatLayer(points, {
      radius: 40,
      blur: 30,
      maxZoom: 10,
      gradient: { 0.2: '#3B82F6', 0.4: '#10B981', 0.6: '#F59E0B', 0.8: '#F97316', 1.0: '#EF4444' }
    }).addTo(map);
    return () => { map.removeLayer(heat); };
  }, [map, points]);
  return null;
}

export default function HCHOMap() {
  const hotspots = getHCHOHotspots();
  
  // lat, lng, intensity
  const heatPoints = hotspots.map(h => [h.lat, h.lng, h.hchoLevel / 7]);

  const getColor = (level) => {
    if (level > 5) return '#EF4444';
    if (level > 3) return '#F97316';
    return '#3B82F6';
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-purple-100 rounded-lg">
          <MapPin className="w-5 h-5 text-purple-600" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">HCHO Concentration Heatmap</h3>
      </div>
      
      <div className="h-[450px] w-full rounded-xl overflow-hidden border border-slate-200 relative z-0">
        <MapContainer center={[22.5, 78.9]} zoom={5} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />
          <HeatmapLayer points={heatPoints} />
          
          {hotspots.map((hotspot) => (
            <CircleMarker
              key={hotspot.region}
              center={[hotspot.lat, hotspot.lng]}
              radius={8}
              pathOptions={{
                color: getColor(hotspot.hchoLevel),
                fillColor: getColor(hotspot.hchoLevel),
                fillOpacity: 0.7,
                weight: 2
              }}
            >
              <Popup className="rounded-xl border-none shadow-lg">
                <div className="p-1 min-w-[150px]">
                  <h4 className="font-bold text-slate-800 mb-2 border-b pb-1">{hotspot.region}</h4>
                  <div className="text-sm text-slate-600 space-y-1.5">
                    <p className="flex justify-between"><span className="font-medium text-slate-500">HCHO:</span> <span className="font-semibold text-slate-800">{hotspot.hchoLevel.toFixed(2)} ppb</span></p>
                    <p className="flex justify-between"><span className="font-medium text-slate-500">Fires:</span> <span className="font-semibold text-slate-800">{hotspot.fireCount}</span></p>
                    <p className="flex justify-between items-center mt-2">
                      <span className="font-medium text-slate-500">Status:</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${hotspot.isHotspot ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600"}`}>
                        {hotspot.isHotspot ? "Hotspot" : "Normal"}
                      </span>
                    </p>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
