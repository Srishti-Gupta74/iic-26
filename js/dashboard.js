// ============================================
// DASHBOARD CONTROLLER - AQI CHARTS & MAP
// ============================================

class DashboardController {
    constructor() {
        this.data = MockDataService;
        this.aqiData = [];
        this.initializeCharts();
        this.loadData();
        this.setupFilters();
    }

    initializeCharts() {
        // ===== AQI TREND CHART =====
        const trendCtx = document.getElementById('aqiTrendChart')?.getContext('2d');
        if (trendCtx) {
            const trendData = this.data.getWeeklyTrend();
            this.trendChart = new Chart(trendCtx, {
                type: 'line',
                data: {
                    labels: trendData.labels,
                    datasets: [
                        {
                            label: 'Delhi',
                            data: trendData.datasets.delhi,
                            borderColor: '#EF4444',
                            backgroundColor: 'rgba(239, 68, 68, 0.1)',
                            tension: 0.4,
                            fill: true,
                            pointRadius: 4,
                            pointBackgroundColor: '#EF4444'
                        },
                        {
                            label: 'Mumbai',
                            data: trendData.datasets.mumbai,
                            borderColor: '#F59E0B',
                            backgroundColor: 'rgba(245, 158, 11, 0.1)',
                            tension: 0.4,
                            fill: true,
                            pointRadius: 4,
                            pointBackgroundColor: '#F59E0B'
                        },
                        {
                            label: 'Kolkata',
                            data: trendData.datasets.kolkata,
                            borderColor: '#3B82F6',
                            backgroundColor: 'rgba(59, 130, 246, 0.1)',
                            tension: 0.4,
                            fill: true,
                            pointRadius: 4,
                            pointBackgroundColor: '#3B82F6'
                        },
                        {
                            label: 'Bengaluru',
                            data: trendData.datasets.bangalore,
                            borderColor: '#10B981',
                            backgroundColor: 'rgba(16, 185, 129, 0.1)',
                            tension: 0.4,
                            fill: true,
                            pointRadius: 4,
                            pointBackgroundColor: '#10B981'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: { 
                            position: 'top',
                            labels: {
                                usePointStyle: true,
                                padding: 20
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    return context.dataset.label + ': ' + context.parsed.y + ' AQI';
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: { display: true, text: 'AQI Index', color: '#64748B' },
                            grid: { color: 'rgba(0,0,0,0.05)' }
                        },
                        x: {
                            grid: { display: false }
                        }
                    }
                }
            });
        }

        // ===== POLLUTANT COMPOSITION CHART =====
        const pollCtx = document.getElementById('pollutantChart')?.getContext('2d');
        if (pollCtx) {
            const pollData = this.data.getPollutantComposition();
            this.pollChart = new Chart(pollCtx, {
                type: 'doughnut',
                data: {
                    labels: ['PM2.5', 'PM10', 'NO₂', 'O₃', 'CO', 'SO₂'],
                    datasets: [{
                        data: [
                            pollData.pm25,
                            pollData.pm10,
                            pollData.no2,
                            pollData.o3,
                            pollData.co,
                            pollData.so2
                        ],
                        backgroundColor: ['#EF4444', '#F59E0B', '#3B82F6', '#10B981', '#8B5CF6', '#EC4899'],
                        borderWidth: 2,
                        borderColor: '#fff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: { 
                            position: 'right',
                            labels: {
                                usePointStyle: true,
                                padding: 16
                            }
                        }
                    },
                    cutout: '65%'
                }
            });
        }
    }

    loadData() {
        this.aqiData = this.data.getAQIData();
        this.updateStats();
        this.updateCityList();
        this.updateMap();
    }

    updateStats() {
        const avg = this.aqiData.reduce((sum, c) => sum + c.aqi, 0) / this.aqiData.length;
        const worst = this.aqiData.reduce((max, c) => c.aqi > max.aqi ? c : max);
        const pollutants = this.data.getPollutantComposition();
        const worstPoll = Object.entries(pollutants).reduce((a, b) => a[1] > b[1] ? a : b);

        document.getElementById('avgAQI').textContent = Math.round(avg);
        document.getElementById('worstCity').textContent = worst.city;
        document.getElementById('worstAQI').textContent = `${worst.aqi} AQI`;
        document.getElementById('worstPollutant').textContent = worstPoll[0].toUpperCase();

        // Update trend
        const trendEl = document.querySelector('.trend');
        if (trendEl) {
            const trend = avg > 150 ? '⚠️ Unhealthy' : avg > 100 ? '🟡 Moderate' : '✅ Good';
            trendEl.textContent = trend;
            trendEl.style.color = avg > 150 ? '#EF4444' : avg > 100 ? '#F59E0B' : '#10B981';
        }
    }

    updateCityList() {
        const sorted = [...this.aqiData].sort((a, b) => b.aqi - a.aqi);
        const list = document.getElementById('cityList');
        
        if (!list) return;
        
        list.innerHTML = sorted.map(city => {
            const color = this.getAQIColor(city.aqi);
            const status = this.getAQIStatus(city.aqi);
            return `
                <div class="city-item">
                    <span class="city-name">${city.city}</span>
                    <div class="aqi-bar">
                        <div class="aqi-fill" style="width: ${(city.aqi / 500) * 100}%; background: ${color}"></div>
                    </div>
                    <span class="aqi-value" style="color: ${color}">
                        ${city.aqi}
                        <span style="font-size: 0.65rem; font-weight: 400; color: var(--gray-500); display: block;">
                            ${status}
                        </span>
                    </span>
                </div>
            `;
        }).join('');
    }

    updateMap() {
        const mapContainer = document.getElementById('map');
        if (!mapContainer) return;

        // Initialize map if not exists
        if (!window.aqiMap) {
            window.aqiMap = L.map('map').setView([20.5937, 78.9629], 5);
            
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 18
            }).addTo(window.aqiMap);
        }

        // Clear existing markers
        window.aqiMap.eachLayer((layer) => {
            if (layer instanceof L.CircleMarker) {
                window.aqiMap.removeLayer(layer);
            }
        });

        // Add new markers
        this.aqiData.forEach(city => {
            const coords = this.getCityCoords(city.city);
            if (coords) {
                const color = this.getAQIColor(city.aqi);
                const radius = Math.max(10, city.aqi / 15);
                
                L.circleMarker([coords.lat, coords.lng], {
                    radius: radius,
                    color: color,
                    fillColor: color,
                    fillOpacity: 0.7,
                    weight: 2,
                    className: 'city-marker'
                }).addTo(window.aqiMap)
                  .bindPopup(`
                      <div style="font-family: Inter, sans-serif; padding: 8px;">
                          <strong style="font-size: 1.1rem;">${city.city}</strong><br>
                          <b>AQI:</b> ${city.aqi}<br>
                          <b>PM2.5:</b> ${city.pm25} μg/m³<br>
                          <b>Status:</b> <span style="color: ${color}; font-weight: 600;">${this.getAQIStatus(city.aqi)}</span>
                      </div>
                  `);
            }
        });
    }

    getCityCoords(city) {
        const coords = {
            'Delhi': { lat: 28.6139, lng: 77.2090 },
            'Mumbai': { lat: 19.0760, lng: 72.8777 },
            'Kolkata': { lat: 22.5726, lng: 88.3639 },
            'Chennai': { lat: 13.0827, lng: 80.2707 },
            'Bengaluru': { lat: 12.9716, lng: 77.5946 },
            'Hyderabad': { lat: 17.3850, lng: 78.4867 },
            'Ahmedabad': { lat: 23.0225, lng: 72.5714 },
            'Pune': { lat: 18.5204, lng: 73.8567 },
            'Jaipur': { lat: 26.9124, lng: 75.7873 },
            'Lucknow': { lat: 26.8467, lng: 80.9462 },
            'Patna': { lat: 25.5941, lng: 85.1376 },
            'Nagpur': { lat: 21.1458, lng: 79.0882 },
            'Indore': { lat: 22.7196, lng: 75.8577 },
            'Bhopal': { lat: 23.2599, lng: 77.4126 },
            'Varanasi': { lat: 25.3176, lng: 82.9739 }
        };
        return coords[city] || null;
    }

    getAQIColor(aqi) {
        if (aqi <= 50) return '#10B981';
        if (aqi <= 100) return '#F59E0B';
        if (aqi <= 200) return '#F97316';
        if (aqi <= 300) return '#EF4444';
        return '#7C2D12';
    }

    getAQIStatus(aqi) {
        if (aqi <= 50) return 'Good';
        if (aqi <= 100) return 'Moderate';
        if (aqi <= 200) return 'Unhealthy';
        if (aqi <= 300) return 'Very Unhealthy';
        return 'Hazardous';
    }

    setupFilters() {
        const regionFilter = document.getElementById('regionFilter');
        const dateFilter = document.getElementById('dateFilter');
        
        regionFilter?.addEventListener('change', () => {
            this.loadData();
        });
        
        dateFilter?.addEventListener('change', () => {
            this.loadData();
        });
    }

    refresh() {
        this.loadData();
        // Update charts
        const trendData = this.data.getWeeklyTrend();
        this.trendChart.data.datasets.forEach((ds, i) => {
            const cities = ['delhi', 'mumbai', 'kolkata', 'bangalore'];
            ds.data = trendData.datasets[cities[i]] || [];
        });
        this.trendChart.update();
        
        const pollData = this.data.getPollutantComposition();
        this.pollChart.data.datasets[0].data = [
            pollData.pm25, pollData.pm10, pollData.no2,
            pollData.o3, pollData.co, pollData.so2
        ];
        this.pollChart.update();
    }
}

// ===== REFRESH FUNCTION =====
function refreshData() {
    if (window.dashboard) {
        window.dashboard.refresh();
        // Show feedback
        const btn = document.querySelector('.nav-cta .btn-primary');
        if (btn) {
            const original = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Updated!';
            setTimeout(() => {
                btn.innerHTML = original;
            }, 2000);
        }
    }
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('map')) {
        window.dashboard = new DashboardController();
    }
});