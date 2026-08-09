import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wind, MapPin, ArrowUp, Flame, ChevronDown } from 'lucide-react';
import StatCard from '../components/StatCard';
import CorrelationChart from '../components/CorrelationChart';
import SourceChart from '../components/SourceChart';
import HotspotList from '../components/HotspotList';
import TransportAnalysis from '../components/TransportAnalysis';
import HCHOMap from '../components/HCHOMap';
import { getHCHOHotspots, fireHCHOCorrelation } from '../data/mockData';

export default function HCHOAnalysis() {
  const [season, setSeason] = useState('All Seasons');
  
  const hotspots = getHCHOHotspots();
  const activeHotspots = hotspots.filter(h => h.isHotspot);
  
  // Calculations for stats
  const avgHCHO = hotspots.reduce((acc, h) => acc + h.hchoLevel, 0) / hotspots.length;
  const maxHCHO = Math.max(...hotspots.map(h => h.hchoLevel));
  const totalFires = fireHCHOCorrelation.reduce((acc, curr) => acc + curr.fireCount, 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-slate-50 p-6"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <div className="p-2 bg-purple-100 text-purple-500 rounded-lg">
                <Flame className="w-6 h-6" />
              </div>
              HCHO Hotspot Analysis
            </h1>
            <p className="text-slate-500 mt-1">Formaldehyde concentration mapping using satellite data</p>
          </div>
          
          <div className="relative">
            <select 
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2.5 pl-4 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-medium cursor-pointer transition-shadow"
            >
              <option>All Seasons</option>
              <option>Post-Monsoon</option>
              <option>Pre-Monsoon</option>
              <option>Winter</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Stats Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              icon={Wind}
              iconColor="cyan"
              title="Average HCHO"
              value={avgHCHO.toFixed(2)}
              subtitle="ppb"
              delay={0}
            />
            <StatCard 
              icon={MapPin}
              iconColor="purple"
              title="Hotspots Detected"
              value={activeHotspots.length}
              subtitle="Regions"
              delay={0.1}
            />
            <StatCard 
              icon={ArrowUp}
              iconColor="indigo"
              title="Max HCHO Level"
              value={maxHCHO.toFixed(1)}
              subtitle="ppb"
              delay={0.2}
            />
            <StatCard 
              icon={Flame}
              iconColor="violet"
              title="Total Fire Incidents"
              value={totalFires.toLocaleString()}
              subtitle="Last 30 days"
              delay={0.3}
            />
          </motion.div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div variants={itemVariants} className="h-full">
              <CorrelationChart />
            </motion.div>
            <motion.div variants={itemVariants} className="h-full">
              <SourceChart />
            </motion.div>
          </div>

          {/* Hotspots List */}
          <motion.div variants={itemVariants}>
            <HotspotList />
          </motion.div>

          {/* Transport Analysis */}
          <motion.div variants={itemVariants}>
            <TransportAnalysis />
          </motion.div>

          {/* Map */}
          <motion.div variants={itemVariants}>
            <HCHOMap />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
