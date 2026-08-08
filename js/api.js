// ============================================
// API CONFIGURATION - FOR ML TEAM INTEGRATION
// ============================================

const API = {
    // ===== GET AQI DATA =====
    getAQIData: async () => {
        // TODO: Replace with real API call
        // return await fetch('http://localhost:5000/api/aqi').then(r => r.json());
        return MockDataService.getAQIData();
    },

    // ===== GET HCHO HOTSPOTS =====
    getHCHOHotspots: async () => {
        // TODO: Replace with real API call
        // return await fetch('http://localhost:5000/api/hcho/hotspots').then(r => r.json());
        return MockDataService.getHCHOHotspots();
    },

    // ===== GET WEEKLY TREND =====
    getWeeklyTrend: async () => {
        // TODO: Replace with real API call
        return MockDataService.getWeeklyTrend();
    },

    // ===== GET POLLUTANT COMPOSITION =====
    getPollutantComposition: async () => {
        // TODO: Replace with real API call
        return MockDataService.getPollutantComposition();
    },

    // ===== GET SOURCE REGIONS =====
    getSourceRegions: async () => {
        // TODO: Replace with real API call
        return MockDataService.getSourceRegions();
    },

    // ===== GET FIRE-HCHO CORRELATION =====
    getFireHCHOCorrelation: async () => {
        // TODO: Replace with real API call
        return MockDataService.getFireHCHOCorrelation();
    },

    // ===== GET LIVE UPDATE =====
    getLiveUpdate: async () => {
        // TODO: Replace with real API call
        return MockDataService.getLiveUpdate();
    },

    // ===== GET MODEL METRICS =====
    getModelMetrics: async () => {
        // TODO: Replace with real API call
        return MockDataService.getModelMetrics();
    }
};

// Make globally available
window.API = API;

console.log('🔌 API Module Ready - Replace with real endpoints!');