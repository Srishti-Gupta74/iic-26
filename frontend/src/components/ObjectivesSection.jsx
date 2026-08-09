import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Satellite, MapPin, Flame, ArrowRight } from 'lucide-react';

export default function ObjectivesSection() {
  const cards = [
    {
      icon: <Satellite className="w-6 h-6 text-violet-500" />,
      title: "Surface AQI Development",
      desc: "High-resolution spatial maps bridging the gap between satellite column density data and ground-level breathable air quality metrics.",
      link: "/dashboard",
      accent: false
    },
    {
      icon: <MapPin className="w-6 h-6 text-violet-500" />,
      title: "HCHO Hotspot Mapping",
      desc: "Pinpointing dense formaldehyde concentrations to identify secondary organic aerosols precursors across urban centers.",
      link: "/hcho",
      accent: true
    },
    {
      icon: <Flame className="w-6 h-6 text-violet-500" />,
      title: "Source Identification",
      desc: "Tracking major emission source regions including industrial corridors and seasonal agricultural stubble burning zones.",
      link: "/hcho",
      accent: false
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-violet-500 tracking-widest uppercase mb-3">
            Mission Objectives
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-500">Our Space Vision</span>
          </h3>
          <p className="text-lg text-slate-600">
            Translating complex satellite observations into actionable environmental intelligence for a cleaner, breathable future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ 
                y: -8,
                scale: 1.01,
                borderColor: '#C084FC',
                boxShadow: '0 20px 25px -5px rgba(139, 92, 246, 0.1), 0 10px 10px -5px rgba(139, 92, 246, 0.04)'
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: idx * 0.15 }}
              className={`group bg-white rounded-3xl p-8 border ${card.accent ? 'border-violet-200 border-l-4 border-l-cyan-500' : 'border-slate-100'} cursor-pointer relative overflow-hidden`}
            >
              <div className="w-14 h-14 bg-violet-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-violet-100 transition-colors duration-300">
                {card.icon}
              </div>
              
              <h4 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h4>
              <p className="text-slate-600 mb-8 leading-relaxed">
                {card.desc}
              </p>
              
              <Link to={card.link} className="inline-flex items-center gap-2 text-sm font-bold text-violet-500 group-hover:text-cyan-500 transition-colors">
                Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
