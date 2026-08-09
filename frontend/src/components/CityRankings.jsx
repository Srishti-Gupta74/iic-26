import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { aqiData, getAQIColor, getAQIStatus } from '../data/mockData';

export default function CityRankings() {
  const sortedCities = [...aqiData].sort((a, b) => b.aqi - a.aqi);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-800">City-wise AQI Rankings</h3>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {sortedCities.map((city, index) => {
          const width = Math.min((city.aqi / 500) * 100, 100);
          const colorClass = getAQIColor(city.aqi);
          const status = getAQIStatus(city.aqi);

          return (
            <motion.div
              key={city.city}
              variants={itemVariants}
              className={`p-4 rounded-lg flex flex-col md:flex-row md:items-center gap-4 ${
                index % 2 === 0 ? 'bg-slate-50' : 'bg-white'
              }`}
            >
              <div className="w-12 text-sm font-bold text-gray-400">#{index + 1}</div>
              <div className="w-32 font-medium text-gray-800">{city.city}</div>
              
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-2.5 rounded-full"
                    style={{ width: `${width}%`, backgroundColor: colorClass }}
                  ></div>
                </div>
              </div>

              <div className="w-32 text-right flex flex-col">
                <span className="font-bold text-gray-800 text-lg">{city.aqi}</span>
                <span className="text-xs font-semibold" style={{ color: colorClass }}>
                  {status}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
