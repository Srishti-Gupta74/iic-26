import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cloud, Brain, Satellite, Flame, Database } from 'lucide-react';

export default function TechStackSection() {
  const techs = [
    { name: "Python", icon: <Code2 className="w-5 h-5" /> },
    { name: "Google Earth Engine", icon: <Cloud className="w-5 h-5" /> },
    { name: "CNN-LSTM", icon: <Brain className="w-5 h-5" /> },
    { name: "Sentinel-5P", icon: <Satellite className="w-5 h-5" /> },
    { name: "NASA FIRMS", icon: <Flame className="w-5 h-5" /> },
    { name: "INSAT-3D", icon: <Database className="w-5 h-5" /> },
  ];

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div>
            <h2 className="text-sm font-bold text-violet-500 tracking-widest uppercase mb-2">
              Technology Constellation
            </h2>
            <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-500">
              Tools & Technologies
            </h3>
          </div>
          <div className="hidden md:block w-px h-12 bg-slate-200"></div>
          <p className="text-slate-600 max-w-md text-sm md:text-right">
            Our platform integrates cutting-edge satellite streams with advanced deep learning architectures for unprecedented accuracy.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {techs.map((tech, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -6,
                scale: 1.03,
                borderColor: '#C084FC',
                boxShadow: '0 12px 20px -8px rgba(139, 92, 246, 0.15)'
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: idx * 0.05 }}
              className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-100 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full bg-slate-50 text-slate-400 group-hover:bg-violet-50 group-hover:text-cyan-500 flex items-center justify-center mb-3 transition-colors">
                {tech.icon}
              </div>
              <span className="text-sm font-semibold text-slate-700 group-hover:text-violet-500 transition-colors text-center">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
