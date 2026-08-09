import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] bg-white overflow-hidden flex items-center pt-20 pb-16">
      {/* Astronomical Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.04)_1px,transparent_1px)] bg-[size:40px_40px] z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-purple-600 text-sm font-medium w-max shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-600"></span>
              </span>
              🛰️ ISRO & NCAP Initiative 2026
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-500">Antariksh Drishti</span>
              <br />
              Mapping India's
              <br />
              <span className="relative inline-block">
                Air Quality
                <span className="absolute -bottom-2 left-0 w-full h-2 bg-purple-500/20 rounded-full"></span>
                <span className="absolute -bottom-2 left-0 w-2/3 h-2 bg-purple-500 rounded-full"></span>
              </span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg text-slate-600 max-w-xl">
              Leveraging advanced satellite technology and artificial intelligence to provide high-resolution, real-time air quality monitoring across India, empowering communities and policymakers.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <Link to="/dashboard" className="inline-flex justify-center items-center px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold hover:from-purple-700 hover:to-cyan-600 transition-all shadow-lg shadow-purple-500/30 hover:scale-[1.02] active:scale-[0.98]">
                Launch Dashboard
              </Link>
              <Link to="/hcho" className="inline-flex justify-center items-center px-6 py-3 rounded-xl bg-white text-purple-600 font-semibold border-2 border-violet-200 hover:border-purple-500 hover:bg-violet-50 transition-all hover:scale-[1.02] active:scale-[0.98]">
                Explore Hotspots
              </Link>
            </motion.div>
            
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-100 mt-4">
              <div>
                <div className="text-2xl font-bold text-slate-900">1.7M+</div>
                <div className="text-sm text-slate-500 font-medium">Annual deaths</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">100km</div>
                <div className="text-sm text-slate-500 font-medium">From monitors</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">40%</div>
                <div className="text-sm text-slate-500 font-medium">NCAP target</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative lg:h-full flex items-center justify-center"
          >
            {/* Background decorative elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
            
            <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-3xl p-6 shadow-2xl shadow-slate-200/50 hover:shadow-purple-500/10 transition-all duration-500 relative z-10">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-4">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  <span>🛰️</span> Live Telemetry
                </h3>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-600 text-xs font-bold tracking-wider">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
                  LIVE
                </span>
              </div>
              
              <div className="space-y-4">
                {[
                  { city: 'Delhi', aqi: 376, color: 'text-rose-600', bg: 'bg-rose-50', bar: 'bg-rose-500', width: '90%' },
                  { city: 'Kolkata', aqi: 178, color: 'text-purple-600', bg: 'bg-violet-50', bar: 'bg-purple-500', width: '50%' },
                  { city: 'Mumbai', aqi: 156, color: 'text-cyan-600', bg: 'bg-cyan-50', bar: 'bg-cyan-500', width: '45%' },
                  { city: 'Bengaluru', aqi: 89, color: 'text-emerald-600', bg: 'bg-emerald-50', bar: 'bg-emerald-500', width: '25%' },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-2">
                    <div className="flex justify-between items-end">
                      <span className="font-medium text-slate-700">{item.city}</span>
                      <span className={`font-bold ${item.color} ${item.bg} px-2 py-0.5 rounded-md text-sm`}>
                        AQI {item.aqi}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: item.width }}
                        transition={{ duration: 1, delay: 1 + (i * 0.2) }}
                        className={`h-full ${item.bar} rounded-full`}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between items-center pt-5 mt-5 border-t border-slate-100">
                <span className="text-xs text-slate-500 font-medium">Data sync: Real-time</span>
                <span className="text-xs font-bold text-cyan-600 flex items-center gap-1 bg-cyan-50 px-2 py-1 rounded">
                  +12% ↑ <span className="text-slate-500 font-normal">vs yesterday</span>
                </span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
