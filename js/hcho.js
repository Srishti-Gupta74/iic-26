// ============================================
// HCHO CONTROLLER - HOTSPOT ANALYSIS
// ============================================

console.log('🔥 hcho.js loaded!');

// ============================================
// HCHO DASHBOARD CLASS
// ============================================
class HCHODashboard {
    constructor() {
        console.log('🚀 Initializing HCHO Dashboard...');
        
        // Check if MockDataService exists
        if (typeof MockDataService === 'undefined') {
            console.error('❌ MockDataService is not defined! Check if mockdata.js loaded.');
            return;
        }
        
        this.data = MockDataService;
        this.hotspots = [];
        this.charts = {};
        
        this.initializeCharts();
        this.loadData();
        this.setupFilters();
    }

    initializeCharts() {
        console.log('📊 Initializing charts...');
        
        // ===== CORRELATION CHART =====
        const corrCtx = document.getElementById('correlationChart');
        if (corrCtx) {
            const ctx = corrCtx.getContext('2d');
            const corrData = this.data.getFireHCHOCorrelation();
            console.log('📈 Correlation data:', corrData);
            
            if (corrData && corrData.length > 0) {
                this.charts.correlation = new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: corrData.map(d => d.month),
                        datasets: [
                            {
                                label: '🔥 Fire Count',
                                data: corrData.map(d => d.fireCount),
                                backgroundColor: 'rgba(239, 68, 68, 0.7)',
                                borderColor: '#EF4444',
                                borderWidth: 2,
                                yAxisID: 'y',
                                borderRadius: 4
                            },
                            {
                                label: '🧪 HCHO (x10 ppb)',
                                data: corrData.map(d => parseFloat(d.hchoLevel) * 10),
                                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                                borderColor: '#3B82F6',
                                borderWidth: 3,
                                yAxisID: 'y1',
                                type: 'line',
                                tension: 0.4,
                                pointRadius: 6,
                                pointBackgroundColor: '#3B82F6',
                                fill: false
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
                                    padding: 16,
                                    color: 'rgba(255,255,255,0.7)'
                                }
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                position: 'left',
                                title: { display: true, text: 'Fire Count', color: 'rgba(255,255,255,0.5)' },
                                grid: { color: 'rgba(255,255,255,0.05)' },
                                ticks: { color: 'rgba(255,255,255,0.5)' }
                            },
                            y1: {
                                beginAtZero: true,
                                position: 'right',
                                title: { display: true, text: 'HCHO (x10 ppb)', color: 'rgba(255,255,255,0.5)' },
                                grid: { drawOnChartArea: false },
                                ticks: { color: 'rgba(255,255,255,0.5)' }
                            },
                            x: {
                                grid: { display: false },
                                ticks: { color: 'rgba(255,255,255,0.5)' }
                            }
                        }
                    }
                });
                console.log('✅ Correlation chart created!');
            } else {
                console.warn('⚠️ No correlation data available');
            }
        } else {
            console.warn('⚠️ correlationChart element not found');
        }

        // ===== SOURCE REGION CHART =====
        const sourceCtx = document.getElementById('sourceChart');
        if (sourceCtx) {
            const ctx = sourceCtx.getContext('2d');
            const sourceData = this.data.getSourceRegions();
            console.log('📊 Source data:', sourceData);
            
            if (sourceData && Object.keys(sourceData).length > 0) {
                this.charts.source = new Chart(ctx, {
                    type: 'polarArea',
                    data: {
                        labels: Object.keys(sourceData),
                        datasets: [{
                            data: Object.values(sourceData).map(d => 
                                parseFloat(d.contribution)
                            ),
                            backgroundColor: ['#EF4444', '#F59E0B', '#3B82F6', '#10B981'],
                            borderColor: 'rgba(255,255,255,0.2)',
                            borderWidth: 2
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
                                    padding: 12,
                                    color: 'rgba(255,255,255,0.7)'
                                }
                            }
                        },
                        scales: {
                            r: {
                                beginAtZero: true,
                                max: 100,
                                ticks: {
                                    stepSize: 20,
                                    color: 'rgba(255,255,255,0.3)'
                                },
                                grid: {
                                    color: 'rgba(255,255,255,0.05)'
                                }
                            }
                        }
                    }
                });
                console.log('✅ Source chart created!');
            } else {
                console.warn('⚠️ No source data available');
            }
        } else {
            console.warn('⚠️ sourceChart element not found');
        }
    }

    loadData() {
        console.log('🔄 Loading HCHO data...');
        
        try {
            this.hotspots = this.data.getHCHOHotspots();
            console.log('📋 Hotspots loaded:', this.hotspots.length, 'regions');
            
            if (this.hotspots && this.hotspots.length > 0) {
                this.updateStats();
                this.updateHotspotList();
                this.updateMap();
                this.updateTransport();
                console.log('✅ All data loaded successfully!');
            } else {
                console.warn('⚠️ No hotspot data available');
                this.showNoDataMessage();
            }
        } catch (error) {
            console.error('❌ Error loading data:', error);
        }
    }

    updateStats() {
        console.log('📊 Updating stats...');
        
        try {
            const avg = this.hotspots.reduce((sum, h) => sum + parseFloat(h.hchoLevel), 0) / this.hotspots.length;
            const hotspots = this.hotspots.filter(h => h.isHotspot);
            const max = Math.max(...this.hotspots.map(h => parseFloat(h.hchoLevel)));
            const totalFires = this.hotspots.reduce((sum, h) => sum + h.fireCount, 0);

            document.getElementById('avgHCHO').textContent = avg.toFixed(2);
            document.getElementById('hotspotCount').textContent = hotspots.length;
            document.getElementById('maxHCHO').textContent = max.toFixed(2);
            document.getElementById('totalFires').textContent = totalFires.toLocaleString();
            
            console.log('✅ Stats updated:', { avg, hotspots: hotspots.length, max, totalFires });
        } catch (error) {
            console.error('❌ Error updating stats:', error);
        }
    }

    updateHotspotList() {
        console.log('📋 Updating hotspot list...');
        
        try {
            const sorted = [...this.hotspots]
                .filter(h => h.isHotspot)
                .sort((a, b) => parseFloat(b.hchoLevel) - parseFloat(a.hchoLevel));
            
            const list = document.getElementById('hotspotList');
            
            if (!list) {
                console.warn('⚠️ hotspotList element not found');
                return;
            }
            
            if (sorted.length === 0) {
                list.innerHTML = `
                    <div style="text-align: center; padding: 40px; color: rgba(255,255,255,0.5);">
                        <i class="fas fa-info-circle" style="font-size: 2rem;"></i>
                        <p>No hotspots detected in this season</p>
                    </div>
                `;
                return;
            }
            
            list.innerHTML = sorted.slice(0, 10).map((h, i) => {
                const hcho = parseFloat(h.hchoLevel);
                const badgeClass = hcho > 5 ? 'critical' : hcho > 3 ? 'moderate' : '';
                const badgeText = hcho > 5 ? 'Critical' : hcho > 3 ? 'High' : 'Moderate';
                
                return `
                    <div class="hotspot-item" style="animation: fadeIn 0.5s ease ${i * 0.1}s both;">
                        <span class="rank">#${i + 1}</span>
                        <div class="hotspot-info">
                            <h4>${h.region}</h4>
                            <span class="hcho-level">🧪 HCHO: ${h.hchoLevel} ppb</span>
                            <span class="fire-count">🔥 ${h.fireCount} fires</span>
                        </div>
                        <span class="hotspot-badge ${badgeClass}">${badgeText}</span>
                    </div>
                `;
            }).join('');
            
            console.log('✅ Hotspot list updated with', sorted.length, 'entries');
        } catch (error) {
            console.error('❌ Error updating hotspot list:', error);
        }
    }

    updateMap() {
        console.log('🗺️ Updating HCHO map...');
        
        try {
            const mapContainer = document.getElementById('hchoMap');
            if (!mapContainer) {
                console.warn('⚠️ hchoMap element not found');
                return;
            }

            // Initialize map if not exists
            if (!window.hchoMap) {
                window.hchoMap = L.map('hchoMap').setView([20.5937, 78.9629], 5);
                
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap contributors',
                    maxZoom: 18
                }).addTo(window.hchoMap);
                
                console.log('✅ Map initialized!');
            }

            // Clear existing markers
            window.hchoMap.eachLayer((layer) => {
                if (layer instanceof L.CircleMarker) {
                    window.hchoMap.removeLayer(layer);
                }
            });

            // Add new markers
            let markerCount = 0;
            this.hotspots.forEach(h => {
                if (h.lat && h.lng) {
                    const hcho = parseFloat(h.hchoLevel);
                    const color = hcho > 5 ? '#EF4444' : hcho > 3 ? '#F59E0B' : '#3B82F6';
                    const radius = Math.max(8, hcho * 3);
                    
                    L.circleMarker([h.lat, h.lng], {
                        radius: radius,
                        color: color,
                        fillColor: color,
                        fillOpacity: 0.7,
                        weight: 2
                    }).addTo(window.hchoMap)
                      .bindPopup(`
                          <div style="font-family: Inter, sans-serif; padding: 8px; color: #0F172A;">
                              <strong style="font-size: 1.1rem;">${h.region}</strong><br>
                              <b>HCHO:</b> ${h.hchoLevel} ppb<br>
                              <b>Fire Count:</b> ${h.fireCount}<br>
                              <b>Status:</b> <span style="color: ${color}; font-weight: 600;">${h.isHotspot ? '🔥 Hotspot' : '✅ Normal'}</span>
                          </div>
                      `);
                    markerCount++;
                }
            });
            
            console.log('✅ Map updated with', markerCount, 'markers');
        } catch (error) {
            console.error('❌ Error updating map:', error);
        }
    }

    updateTransport() {
        console.log('🚚 Updating transport analysis...');
        
        try {
            const directions = ['North-West', 'North-East', 'South-East', 'South-West'];
            const paths = [
                'Punjab → Haryana → Delhi → UP',
                'UP → Bihar → West Bengal',
                'Maharashtra → Madhya Pradesh'
            ];
            const regions = [
                'Delhi NCR, UP, Haryana, Punjab',
                'Bihar, West Bengal, Odisha',
                'Maharashtra, MP, Gujarat'
            ];
            
            const randomIndex = Math.floor(Math.random() * 3);
            
            const windDirEl = document.getElementById('windDirection');
            const pathEl = document.getElementById('transportPath');
            const regionEl = document.getElementById('affectedRegions');
            
            if (windDirEl) windDirEl.textContent = directions[Math.floor(Math.random() * 4)];
            if (pathEl) pathEl.textContent = paths[randomIndex];
            if (regionEl) regionEl.textContent = regions[randomIndex];
            
            console.log('✅ Transport analysis updated');
        } catch (error) {
            console.error('❌ Error updating transport:', error);
        }
    }

    showNoDataMessage() {
        const list = document.getElementById('hotspotList');
        if (list) {
            list.innerHTML = `
                <div style="text-align: center; padding: 40px; color: rgba(255,255,255,0.5);">
                    <i class="fas fa-database" style="font-size: 2rem;"></i>
                    <p>No data available. Please check your data source.</p>
                </div>
            `;
        }
    }

    setupFilters() {
        const seasonFilter = document.getElementById('seasonFilter');
        
        if (seasonFilter) {
            seasonFilter.addEventListener('change', (e) => {
                console.log('🔄 Season filter changed to:', e.target.value);
                this.loadData();
            });
        }
    }
}

// ===== ADD FADE-IN ANIMATION =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM loaded, initializing HCHO Dashboard...');
    
    // Check if MockDataService exists
    if (typeof MockDataService === 'undefined') {
        console.error('❌ MockDataService not found! Check if mockdata.js loaded.');
        return;
    }
    
    if (document.getElementById('hchoMap')) {
        try {
            window.hchoDashboard = new HCHODashboard();
        } catch (error) {
            console.error('❌ Error initializing HCHO Dashboard:', error);
        }
    } else {
        console.log('ℹ️ Not on HCHO page, skipping initialization');
    }
});

console.log('✅ hcho.js loaded successfully!');