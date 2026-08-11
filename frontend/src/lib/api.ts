/**
 * API client for the Antariksh Drishti FastAPI backend.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

async function fetchApi<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

export interface CityAqi {
  city: string;
  aqi: number;
  pm25: number;
  status: string;
  lat: number;
  lng: number;
}

export interface SummaryStats {
  cpcb_stations_validated: number;
  station_days: number;
  pollutants_tracked: number;
  grid_cells: number;
  annual_deaths_million: number;
  ncap_target_percent: number;
  monitor_gap_km: number;
  data_period: string;
  fire_linked_hotspots: number;
  dominant_pollutant: string;
  highest_aqi_region: string;
  strongest_hcho_hotspot: string;
}

export interface Pollutant {
  key: string;
  source: string;
  health: string;
  influence: number;
}

export interface FireCorrelation {
  month: string;
  fire_count: number;
  hcho_level: number;
}

export interface SourceRegion {
  hcho_level: string;
  contribution: number;
  sources: string[];
}

export const api = {
  getSummaryStats: () => fetchApi<SummaryStats>('/api/stats/summary'),
  getModelMetrics: () => fetchApi<any>('/api/model/metrics'),
  getCityAqi: () => fetchApi<CityAqi[]>('/api/aqi/cities'),
  getPollutants: () => fetchApi<Pollutant[]>('/api/pollutants'),
  getAqiFrames: () => fetchApi<any>('/api/aqi/frames'),
  getGasGrids: () => fetchApi<any>('/api/aqi/gas-grids'),
  getHchoGrid: () => fetchApi<any>('/api/hcho/grid'),
  getHotspots: () => fetchApi<any>('/api/hcho/hotspots'),
  getHchoSources: () => fetchApi<Record<string, SourceRegion>>('/api/hcho/sources'),
  getFires: () => fetchApi<any>('/api/fires'),
  getFireCorrelation: () => fetchApi<FireCorrelation[]>('/api/fires/correlation'),
  getTrajectory: () => fetchApi<any>('/api/transport/trajectory'),
  getIndiaGeo: () => fetchApi<any>('/api/geo/india'),
};
