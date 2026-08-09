import React from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { getHCHOHotspots } from '../data/mockData';

export default function HotspotList() {
  const hotspots = getHCHOHotspots()
    .filter(h => h.isHotspot)
    .sort((a, b) => b.hchoLevel - a.hchoLevel);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const getSeverityBadge = (hcho) => {
    if (hcho > 5) return <span className="px-3 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full">Critical</span>;
    if (hcho > 3) return <span className="px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded-full">High</span>;
    return <span className="px-3 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">Moderate</span>;
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-violet-100 rounded-lg">
          <Flame className="w-5 h-5 text-violet-500" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">HCHO Hotspot Rankings</h3>
      </div>
      
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {hotspots.map((hotspot, index) => (
          <motion.div 
            key={hotspot.region} 
            variants={item}
            whileHover={{ y: -3, scale: 1.015, borderColor: '#C084FC', boxShadow: '0 10px 15px -3px rgba(139, 92, 246, 0.05)' }}
            whileTap={{ scale: 0.99 }}
            className="flex items-center gap-4 p-4 border border-slate-100 rounded-xl bg-white hover:bg-slate-50 transition-all duration-200 cursor-pointer"
          >
            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-violet-500 text-white font-bold rounded-full shadow-sm">
              {index + 1}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-800">{hotspot.region}</h4>
              <div className="text-sm text-slate-500 mt-1 flex justify-between">
                <span>HCHO: {hotspot.hchoLevel.toFixed(1)} ppb</span>
                <span>Fires: {hotspot.fireCount}</span>
              </div>
            </div>
            <div className="flex-shrink-0">
              {getSeverityBadge(hotspot.hchoLevel)}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
