// ============================================
// MAIN JAVASCRIPT - NAVIGATION & ANIMATIONS
// ============================================

// ===== HAMBURGER MENU TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
});

// ===== ANIMATED COUNTERS =====
const counters = document.querySelectorAll('.stat-number');

const animateCounter = (counter) => {
    const target = parseFloat(counter.getAttribute('data-target'));
    if (isNaN(target)) return;
    
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += step;
        if (current < target) {
            counter.textContent = Math.round(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target + (target % 1 === 0 ? '' : '+');
        }
    };
    updateCounter();
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
        }
    });
});

counters.forEach(counter => observer.observe(counter));

// ===== NAVBAR SHADOW ON SCROLL =====
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        nav.style.boxShadow = '0 1px 2px 0 rgba(0,0,0,0.05)';
    }
});

// ===== LIVE DATA UPDATES =====
const updateLiveData = () => {
    const data = MockDataService.getLiveUpdate();
    
    const liveAQI = document.getElementById('liveAQI');
    const liveCity = document.getElementById('liveCity');
    const trendStatus = document.getElementById('trendStatus');
    const liveFires = document.getElementById('liveFires');
    
    if (liveAQI) liveAQI.textContent = data.delhiAQI;
    if (liveCity) liveCity.textContent = data.worstCity;
    if (liveFires) liveFires.textContent = data.fireCount;
    
    if (trendStatus) {
        trendStatus.textContent = data.trend;
        trendStatus.style.color = data.trend === 'Worsening' ? '#EF4444' : 
                                   data.trend === 'Improving' ? '#10B981' : '#F59E0B';
    }
};

// Update every 30 seconds
setInterval(updateLiveData, 30000);
updateLiveData();

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

console.log('🌿 AirQ India - Frontend Loaded Successfully!');