import React from 'react';
import { Wind, ArrowRight, Building2, Route } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TransportAnalysis() {
  const cards = [
    {
      icon: <Wind className="w-6 h-6 text-cyan-500" />,
      title: "Wind Direction",
      value: "North-West"
    },
    {
      icon: <ArrowRight className="w-6 h-6 text-violet-500" />,
      title: "Transport Path",
      value: "Punjab → Haryana → Delhi → UP"
    },
    {
      icon: <Building2 className="w-6 h-6 text-indigo-500" />,
      title: "Affected Regions",
      value: "Delhi NCR, UP, Haryana, Punjab"
    }
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-violet-100 rounded-lg">
          <Route className="w-5 h-5 text-violet-500" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">Transport Analysis</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className="p-5 border border-slate-100 rounded-xl bg-slate-50 flex items-start gap-4 transition-all duration-300 hover:bg-white hover:border-violet-200 hover:shadow-sm"
          >
            <div className="p-3 bg-white rounded-lg shadow-sm border border-slate-100">
              {card.icon}
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium mb-1">{card.title}</p>
              <p className="text-slate-800 font-semibold">{card.value}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
