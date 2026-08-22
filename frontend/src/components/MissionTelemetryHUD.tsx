'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function MissionTelemetryHUD() {
  const stats = [
    { label: 'SPATIAL GRID', value: '1 kmÂ²', sub: 'High-res surface mapping', color: '#a855f7', pos: { top: '10%', left: '0%' } },
    { label: 'TEST ACCURACY', value: '94.2%', sub: 'RÂ² CNN-LSTM Test Set', color: '#e9d5ff', pos: { top: '10%', right: '0%' } },
    { label: 'TRANSPORT RISK', value: 'HIGH', sub: 'Punjab â†’ Delhi NCR path', color: '#c084fc', pos: { bottom: '10%', left: '0%' } },
    { label: 'DATA STATUS', value: 'LIVE', sub: '161 CPCB stations | Active', color: '#f3e8ff', pos: { bottom: '10%', right: '0%' } },
  ];

  return (
    <div style={{ 
      position: 'relative', 
      width: '100%', 
      maxWidth: '850px', 
      margin: '2rem auto', 
      height: '420px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Background Grid Lines */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(168,85,247,0)" />
            <stop offset="20%" stopColor="rgba(168,85,247,0.3)" />
            <stop offset="80%" stopColor="rgba(168,85,247,0.3)" />
            <stop offset="100%" stopColor="rgba(168,85,247,0)" />
          </linearGradient>
        </defs>
        
        {/* Crosshair Lines */}
        <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="4 4" />
        
        {/* Diagonal connecting lines */}
        <motion.path 
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          d="M 25% 25% L 50% 50% L 75% 25%" 
          stroke="rgba(168,85,247,0.2)" fill="none" strokeWidth="1" 
        />
        <motion.path 
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          d="M 25% 75% L 50% 50% L 75% 75%" 
          stroke="rgba(168,85,247,0.2)" fill="none" strokeWidth="1" 
        />
        
        {/* Corner Brackets */}
        <path d="M 0 20 L 0 0 L 20 0" stroke="rgba(255,255,255,0.1)" fill="none" strokeWidth="2" />
        <path d="M 100% 20 L 100% 0 L calc(100% - 20px) 0" stroke="rgba(255,255,255,0.1)" fill="none" strokeWidth="2" />
        <path d="M 0 calc(100% - 20px) L 0 100% L 20 100%" stroke="rgba(255,255,255,0.1)" fill="none" strokeWidth="2" />
        <path d="M 100% calc(100% - 20px) L 100% 100% L calc(100% - 20px) 100%" stroke="rgba(255,255,255,0.1)" fill="none" strokeWidth="2" />
      </svg>

      {/* Central Radar Core */}
      <div style={{
        position: 'relative',
        width: '180px',
        height: '180px',
        borderRadius: '50%',
        border: '1px solid rgba(168,85,247,0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 50px rgba(168,85,247,0.15), inset 0 0 30px rgba(168,85,247,0.1)',
        background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
        zIndex: 10
      }}>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{
            position: 'absolute', inset: -1, borderRadius: '50%',
            border: '2px dashed rgba(168,85,247,0.4)',
            borderTopColor: 'transparent', borderBottomColor: 'transparent'
          }}
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          style={{
            position: 'absolute', inset: 15, borderRadius: '50%',
            border: '1px solid rgba(216,180,254,0.3)',
            borderLeftColor: 'transparent', borderRightColor: 'transparent'
          }}
        />
        
        {/* Core Icon */}
        <div style={{ color: '#ffffff', textAlign: 'center' }}>
          <div className="mono" style={{ fontSize: '0.65rem', letterSpacing: '0.2em' }}>SYS.CORE</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700, marginTop: '0.2rem' }}>OK</div>
        </div>
      </div>

      {/* HUD Data Nodes */}
      {stats.map((s, i) => (
        <motion.div 
          key={s.label}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 + (i * 0.1), duration: 0.5 }}
          style={{
            position: 'absolute',
            ...s.pos,
            background: 'rgba(9, 9, 11, 0.8)',
            backdropFilter: 'blur(10px)',
            border: `1px solid rgba(255,255,255,0.05)`,
            borderLeft: `3px solid ${s.color}`,
            padding: '1.25rem 1.5rem',
            borderRadius: '0 8px 8px 0',
            width: '260px',
            zIndex: 20
          }}
        >
          <div className="label" style={{ color: '#f3e8ff', marginBottom: '0.25rem' }}>{s.label}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 700, color: s.color, lineHeight: 1.1 }}>
            {s.value}
          </div>
          <div className="mono" style={{ fontSize: '0.7rem', color: '#f3e8ff', marginTop: '0.5rem' }}>
            {s.sub}
          </div>
          
          {/* Decorative scanner line inside node */}
          <motion.div 
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: `linear-gradient(90deg, transparent, ${s.color}, transparent)`, opacity: 0.5 }}
          />
        </motion.div>
      ))}
    </div>
  );
}


