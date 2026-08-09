import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, title, value, subtitle, iconColor = 'purple', delay = 0 }) => {
  const colorMap = {
    purple: 'bg-purple-100 text-purple-600',
    cyan: 'bg-cyan-100 text-cyan-600',
    blue: 'bg-blue-100 text-blue-600',
    red: 'bg-red-100 text-red-600',
    green: 'bg-green-100 text-green-600'
  };

  const iconClasses = colorMap[iconColor] || colorMap.purple;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -4, 
        scale: 1.01,
        borderColor: '#8B5CF6',
        boxShadow: '0 12px 20px -8px rgba(139, 92, 246, 0.25)'
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20, delay }}
      className="bg-white border border-slate-200 rounded-xl p-5 cursor-pointer group relative overflow-hidden"
    >
      {/* Subtle orbital ring decoration */}
      <div className="absolute -right-8 -top-8 w-32 h-32 border border-purple-50 rounded-full opacity-50 group-hover:scale-110 group-hover:border-purple-100 transition-transform duration-500" />
      <div className="absolute -right-4 -top-4 w-16 h-16 border border-cyan-50 rounded-full opacity-50 group-hover:scale-110 group-hover:border-cyan-100 transition-transform duration-500 delay-75" />

      <div className="flex items-center gap-4 relative z-10">
        <div className={`p-3 rounded-lg ${iconClasses} group-hover:scale-110 transition-transform duration-300 relative`}>
          {Icon && <Icon className="w-6 h-6 relative z-10" />}
          {/* Micro-animation pulse */}
          <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-20 group-hover:animate-ping ${iconClasses.split(' ')[0]}`} />
        </div>
        <div>
          <h4 className="text-sm font-medium text-slate-500 mb-1">{title}</h4>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{value}</span>
            {subtitle && <span className="text-xs font-medium text-slate-400">{subtitle}</span>}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
