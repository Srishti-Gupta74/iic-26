// ============================================
// MOCK DATA — Migrated from original js/mockdata.js
// Based on real NASA FIRMS + CPCB data patterns
// ============================================

export const fireData = {
  Punjab: { fires: 234, hcho: 6.8 },
  Haryana: { fires: 189, hcho: 5.9 },
  'Uttar Pradesh': { fires: 312, hcho: 4.2 },
  Bihar: { fires: 156, hcho: 3.8 },
  'West Bengal': { fires: 98, hcho: 3.2 },
  Maharashtra: { fires: 67, hcho: 2.5 },
  'Madhya Pradesh': { fires: 145, hcho: 3.6 },
  Rajasthan: { fires: 78, hcho: 2.8 },
  Gujarat: { fires: 56, hcho: 2.1 },
  Karnataka: { fires: 34, hcho: 1.8 },
  Telangana: { fires: 45, hcho: 2.2 },
  Odisha: { fires: 89, hcho: 3.0 },
};

export const aqiData = [
  { city: 'Delhi', aqi: 376, pm25: 245, status: 'Hazardous' },
  { city: 'Lucknow', aqi: 289, pm25: 198, status: 'Very Unhealthy' },
  { city: 'Patna', aqi: 267, pm25: 185, status: 'Very Unhealthy' },
  { city: 'Kolkata', aqi: 178, pm25: 112, status: 'Unhealthy' },
  { city: 'Mumbai', aqi: 156, pm25: 89, status: 'Unhealthy' },
  { city: 'Jaipur', aqi: 134, pm25: 78, status: 'Unhealthy' },
  { city: 'Ahmedabad', aqi: 112, pm25: 68, status: 'Unhealthy for Sensitive' },
  { city: 'Hyderabad', aqi: 95, pm25: 52, status: 'Moderate' },
  { city: 'Bengaluru', aqi: 89, pm25: 45, status: 'Moderate' },
  { city: 'Pune', aqi: 85, pm25: 42, status: 'Moderate' },
  { city: 'Chennai', aqi: 76, pm25: 38, status: 'Moderate' },
  { city: 'Varanasi', aqi: 234, pm25: 156, status: 'Very Unhealthy' },
];

export const cityCoords = {
  Delhi: { lat: 28.6139, lng: 77.209 },
  Mumbai: { lat: 19.076, lng: 72.8777 },
  Kolkata: { lat: 22.5726, lng: 88.3639 },
  Chennai: { lat: 13.0827, lng: 80.2707 },
  Bengaluru: { lat: 12.9716, lng: 77.5946 },
  Hyderabad: { lat: 17.385, lng: 78.4867 },
  Ahmedabad: { lat: 23.0225, lng: 72.5714 },
  Pune: { lat: 18.5204, lng: 73.8567 },
  Jaipur: { lat: 26.9124, lng: 75.7873 },
  Lucknow: { lat: 26.8467, lng: 80.9462 },
  Patna: { lat: 25.5941, lng: 85.1376 },
  Varanasi: { lat: 25.3176, lng: 82.9739 },
};

export const stateCoords = {
  Punjab: { lat: 30.8, lng: 75.4 },
  Haryana: { lat: 29.1, lng: 76.3 },
  'Uttar Pradesh': { lat: 26.8, lng: 80.9 },
  Bihar: { lat: 25.6, lng: 85.1 },
  'West Bengal': { lat: 22.9, lng: 87.8 },
  Maharashtra: { lat: 19.8, lng: 74.5 },
  'Madhya Pradesh': { lat: 22.5, lng: 78.2 },
  Rajasthan: { lat: 26.2, lng: 74.0 },
  Gujarat: { lat: 22.3, lng: 70.8 },
  Karnataka: { lat: 14.5, lng: 76.9 },
  Telangana: { lat: 17.4, lng: 78.8 },
  Odisha: { lat: 20.9, lng: 84.5 },
};

export const weeklyTrend = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: {
    delhi: [356, 372, 389, 341, 365, 398, 376],
    mumbai: [145, 156, 149, 162, 158, 142, 156],
    kolkata: [165, 178, 182, 156, 169, 175, 178],
    chennai: [72, 68, 75, 82, 78, 65, 76],
    bangalore: [82, 89, 92, 85, 78, 84, 89],
  },
};

export const pollutantComposition = {
  pm25: 42,
  pm10: 28,
  no2: 15,
  o3: 8,
  co: 5,
  so2: 2,
};

export const fireHCHOCorrelation = [
  { month: 'Oct', fireCount: 456, hchoLevel: 5.8 },
  { month: 'Nov', fireCount: 523, hchoLevel: 6.2 },
  { month: 'Dec', fireCount: 298, hchoLevel: 4.5 },
  { month: 'Jan', fireCount: 134, hchoLevel: 3.2 },
  { month: 'Feb', fireCount: 89, hchoLevel: 2.8 },
  { month: 'Mar', fireCount: 145, hchoLevel: 3.5 },
  { month: 'Apr', fireCount: 267, hchoLevel: 4.8 },
  { month: 'May', fireCount: 345, hchoLevel: 5.4 },
];

export const sourceRegions = {
  'Indo-Gangetic Plain': {
    hchoLevel: 'High',
    contribution: 65,
    primarySources: [
      'Agricultural Burning (45%)',
      'Industrial Emissions (30%)',
      'Vehicular Pollution (25%)',
    ],
  },
  'North-East India': {
    hchoLevel: 'Moderate',
    contribution: 15,
    primarySources: [
      'Biomass Burning (50%)',
      'Forest Fires (35%)',
      'Urban Emissions (15%)',
    ],
  },
  'Central India': {
    hchoLevel: 'Moderate',
    contribution: 10,
    primarySources: [
      'Forest Fires (40%)',
      'Industrial Activities (35%)',
      'Agricultural Burning (25%)',
    ],
  },
  'Southern India': {
    hchoLevel: 'Low',
    contribution: 10,
    primarySources: [
      'Urban Emissions (50%)',
      'Industrial Zones (30%)',
      'Biomass Burning (20%)',
    ],
  },
};

export const modelMetrics = {
  r2: '0.923',
  rmse: '12.45',
  mae: '8.76',
  accuracy: '94.2',
};

export const liveUpdate = {
  delhiAQI: 376,
  worstCity: 'Delhi',
  trend: 'Worsening',
  fireCount: 234,
  hchoLevel: 6.8,
};

// Utility functions
export function getAQIColor(aqi) {
  if (aqi <= 50) return '#10B981';
  if (aqi <= 100) return '#F59E0B';
  if (aqi <= 200) return '#F97316';
  if (aqi <= 300) return '#EF4444';
  return '#7C2D12';
}

export function getAQIStatus(aqi) {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
}

export function getHCHOHotspots() {
  return Object.entries(fireData).map(([region, data]) => ({
    region,
    hchoLevel: data.hcho,
    fireCount: data.fires,
    isHotspot: data.fires > 100,
    lat: stateCoords[region]?.lat || 21.0,
    lng: stateCoords[region]?.lng || 78.0,
  }));
}
