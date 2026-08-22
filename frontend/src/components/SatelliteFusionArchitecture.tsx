'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function SatelliteFusionArchitecture() {
  const sensors = [
    { name: 'Sentinel-5P TROPOMI', desc: 'HCHO & NO₂ columns', color: '#a855f7' },
    { name: 'INSAT-3D Imager', desc: 'AOD & Meteorology', color: '#38bdf8' },
    { name: 'NASA FIRMS', desc: 'Active fire hotspots', color: '#ef4444' }
  ];

  const outputs = [
    { name: 'Surface AQI Grid', desc: '1 km² spatial resolution', color: '#10b981' },
    { name: 'Stubble Fire Impact', desc: 'Attribution modeling', color: '#f59e0b' }
  ];

  return (
    <div style={{ 
      background: 'rgba(9, 9, 11, 0.6)', 
      border: '1px solid rgba(255,255,255,0.05)', 
      borderRadius: '16px', 
      padding: '3rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* Background Decor */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.2, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '10%', left: '30%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: '350px' }}>
        
        {/* Left: Input Sensors */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '25%' }}>
          {sensors.map((s, i) => (
            <motion.div 
              key={s.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid rgba(255,255,255,0.08)`,
                borderLeft: `4px solid ${s.color}`,
                padding: '1rem',
                borderRadius: '8px'
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, color: '#fff', marginBottom: '0.2rem' }}>{s.name}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{s.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Center: AI Fusion Core */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative' }}>
          
          {/* SVG Animated Connecting Lines from Left to Center */}
          <svg style={{ position: 'absolute', left: '-50%', top: '50%', transform: 'translateY(-50%)', width: '100%', height: '300px', pointerEvents: 'none', zIndex: -1 }}>
            <motion.path 
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.5 }}
              d="M 0 50 Q 150 50 180 150" fill="none" stroke="rgba(168,85,247,0.3)" strokeWidth="2" strokeDasharray="5 5" 
            />
            <motion.path 
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.5 }}
              d="M 0 150 L 180 150" fill="none" stroke="rgba(56,189,248,0.3)" strokeWidth="2" strokeDasharray="5 5" 
            />
            <motion.path 
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.5 }}
              d="M 0 250 Q 150 250 180 150" fill="none" stroke="rgba(239,68,68,0.3)" strokeWidth="2" strokeDasharray="5 5" 
            />
            
            {/* Animated particles on lines */}
            <circle r="3" fill="#a855f7">
              <animateMotion dur="3s" repeatCount="indefinite" path="M 0 50 Q 150 50 180 150" />
            </circle>
            <circle r="3" fill="#38bdf8">
              <animateMotion dur="2.5s" repeatCount="indefinite" path="M 0 150 L 180 150" />
            </circle>
            <circle r="3" fill="#ef4444">
              <animateMotion dur="3.5s" repeatCount="indefinite" path="M 0 250 Q 150 250 180 150" />
            </circle>
          </svg>

          {/* Core UI */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            style={{
              width: '220px', height: '220px',
              background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(16,185,129,0.1))',
              border: '1px solid rgba(168,85,247,0.4)',
              borderRadius: '24px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 40px rgba(168,85,247,0.2)',
              position: 'relative'
            }}
          >
            <div style={{ position: 'absolute', inset: -10, border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '32px' }} />
            
            {/* Neural Net Icon / Abstract */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
               <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 10px #a855f7' }} />
               <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 10px #38bdf8' }} />
               <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px #10b981' }} />
            </div>

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 700, color: '#fff', textAlign: 'center', letterSpacing: '0.05em' }}>
              CNN-LSTM<br/>FUSION ENGINE
            </div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Non-Linear Processing
            </div>
          </motion.div>

          {/* SVG Animated Connecting Lines from Center to Right */}
          <svg style={{ position: 'absolute', right: '-50%', top: '50%', transform: 'translateY(-50%)', width: '100%', height: '300px', pointerEvents: 'none', zIndex: -1 }}>
            <motion.path 
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.5 }}
              d="M 180 150 Q 250 80 400 80" fill="none" stroke="rgba(16,185,129,0.3)" strokeWidth="2" strokeDasharray="5 5" 
            />
            <motion.path 
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.5 }}
              d="M 180 150 Q 250 220 400 220" fill="none" stroke="rgba(245,158,11,0.3)" strokeWidth="2" strokeDasharray="5 5" 
            />
            <circle r="3" fill="#10b981">
              <animateMotion dur="2.5s" repeatCount="indefinite" path="M 180 150 Q 250 80 400 80" />
            </circle>
            <circle r="3" fill="#f59e0b">
              <animateMotion dur="2.5s" repeatCount="indefinite" path="M 180 150 Q 250 220 400 220" />
            </circle>
          </svg>

        </div>

        {/* Right: Output Vectors */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', width: '25%' }}>
           {outputs.map((o, i) => (
            <motion.div 
              key={o.name}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + (i * 0.15) }}
              style={{
                background: 'linear-gradient(90deg, rgba(255,255,255,0.03), rgba(255,255,255,0))',
                border: `1px solid rgba(255,255,255,0.08)`,
                borderRight: `4px solid ${o.color}`,
                padding: '1.25rem',
                borderRadius: '8px',
                textAlign: 'right'
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginBottom: '0.2rem' }}>{o.name}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{o.desc}</div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
