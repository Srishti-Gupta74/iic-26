import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, AlertTriangle, Microscope, MapPin } from 'lucide-react';
import StatCard from '../components/StatCard';
import AQITrendChart from '../components/AQITrendChart';
import PollutantChart from '../components/PollutantChart';
import CityRankings from '../components/CityRankings';
import AQIMap from '../components/AQIMap';
import { aqiData, pollutantComposition } from '../data/mockData';

export default function Dashboard() {
  // Calculate average AQI
  const avgAqi = Math.round(
    aqiData.reduce((acc, curr) => acc + curr.aqi, 0) / aqiData.length
  );

  // Find worst city
  const worstCity = aqiData.reduce((prev, current) => 
    (prev.aqi > current.aqi) ? prev : current
  );

  // Find worst pollutant from composition
  let worstPollutant = '';
  let maxVal = -1;
  Object.entries(pollutantComposition).forEach(([key, val]) => {
    if (val > maxVal) {
      maxVal = val;
      worstPollutant = key;
    }
  });

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#F5F3FF] py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background astronomical decorations */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-200/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        
        {/* Header section */}
        <motion.div 
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          initial="hidden" animate="visible" variants={fadeInUp}
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-500">
              Air Quality Dashboard
            </h1>
            <p className="mt-1 text-sm text-purple-900/60 font-medium">Real-time AQI monitoring across India</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <select className="px-4 py-2 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-gray-700 transition-all">
              <option value="all">All Regions</option>
              <option value="north">North India</option>
              <option value="south">South India</option>
              <option value="east">East India</option>
              <option value="west">West India</option>
            </select>
            <input 
              type="date" 
              className="px-4 py-2 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-gray-700 transition-all"
              defaultValue={new Date().toISOString().split('T')[0]}
            />
          </div>
        </motion.div>

        {/* Stat Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeInUp}>
            <StatCard 
              title="Average AQI" 
              value={avgAqi.toString()} 
              icon={BarChart3} 
              subtitle="-12% from yesterday" 
              iconColor="cyan"
              delay={0}
            />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <StatCard 
              title="Most Affected" 
              value={worstCity.city} 
              icon={AlertTriangle} 
              subtitle={`AQI: ${worstCity.aqi}`} 
              iconColor="red"
              delay={0.1}
            />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <StatCard 
              title="Worst Pollutant" 
              value={worstPollutant.toUpperCase()} 
              icon={Microscope} 
              subtitle="Highest concentration" 
              iconColor="blue"
              delay={0.2}
            />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <StatCard 
              title="Active Stations" 
              value="789" 
              icon={MapPin} 
              subtitle="Across India" 
              iconColor="purple"
              delay={0.3}
            />
          </motion.div>
        </motion.div>

        {/* Charts Row */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <AQITrendChart />
          </motion.div>
          <motion.div variants={fadeInUp} className="lg:col-span-1">
            <PollutantChart />
          </motion.div>
        </motion.div>

        {/* Map Section */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <AQIMap />
        </motion.div>

        {/* Rankings Section */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <CityRankings />
        </motion.div>

      </div>
    </motion.div>
  );
}
