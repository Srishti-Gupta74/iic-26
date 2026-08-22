'use client';

import React, { useState } from 'react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { GlassBadge } from '@/components/reactbits/GlassBadge';
import { 
  Flame, Factory, Ship, Leaf, Wind, 
  ShieldCheck, Map, HeartPulse, Cloud, Satellite, Building2, CheckCircle2, MapPin, Globe, Building
} from 'lucide-react';

const ACTIONS = [
  {
    title: 'Crop Residue Burning',
    confidence: 'High',
    evidence: ['HCHO anomaly', 'VIIRS/MODIS fire cluster', 'downwind path'],
    action: 'Increase crop residue burning surveillance and issue downwind VOC precursor alerts.',
    icon: <Flame size={20} color="#c084fc" />,
    color: '#c084fc',
  },
  {
    title: 'Urban-Industrial VOC',
    confidence: 'Medium',
    evidence: ['HCHO + NO2 / CO context', 'built-up region', 'repeated hotspot'],
    action: 'Prioritize VOC and NO2 source inspection around urban-industrial corridors.',
    icon: <Factory size={20} color="#a78bfa" />,
    color: '#a78bfa',
  },
  {
    title: 'Port / Shipping',
    confidence: 'Medium',
    evidence: ['coastal HCHO/CO signal', 'port proximity', 'persistent anomaly'],
    action: 'Monitor port emissions and shipping-linked combustion signals.',
    icon: <Ship size={20} color="#38bdf8" />,
    color: '#38bdf8',
  },
  {
    title: 'Biogenic VOC',
    confidence: 'Medium',
    evidence: ['high vegetation signal', 'high temperature', 'HCHO enhancement'],
    action: 'Flag ozone precursor risk during hot and stagnant conditions.',
    icon: <Leaf size={20} color="#818cf8" />,
    color: '#818cf8',
  },
  {
    title: 'Transported Plume',
    confidence: 'High',
    evidence: ['upwind source', 'wind alignment', 'downwind hotspot'],
    action: 'Warn receptor districts and cross-check with CPCB station trends.',
    icon: <Wind size={20} color="#6366f1" />,
    color: '#6366f1',
  },
];

const EVIDENCE_CARDS = [
  {
    title: 'Sparse monitoring gap',
    confidence: 'High',
    claim: 'Ground stations provide accurate surface measurements, but many Indian regions remain spatially under-monitored.',
    note: 'Satellite layers help fill spatial gaps but require ground validation.',
  },
  {
    title: 'HCHO as VOC indicator',
    confidence: 'High',
    claim: 'HCHO is a useful proxy for VOC activity and ozone precursor chemistry.',
    note: 'HCHO columns indicate atmospheric VOC oxidation signals, not direct emissions alone.',
  },
  {
    title: 'Biomass burning influence',
    confidence: 'Medium',
    claim: 'Crop residue burning and forest fires can elevate aerosols, CO, VOCs and HCHO over downwind regions.',
    note: 'Fire count, wind fields and lag analysis strengthen attribution but do not prove causality alone.',
  },
  {
    title: 'Pollutant-first AQI',
    confidence: 'High',
    claim: 'Predicting individual pollutants before calculating AQI improves interpretability and validation.',
    note: 'The final AQI is only as reliable as the pollutant estimates and station validation.',
  },
];

function ConfidenceBadge({ level }: { level: string }) {
  const isHigh = level === 'High';
  const isMed = level === 'Medium';
  const color = isHigh ? '#10b981' : isMed ? '#f59e0b' : '#ef4444';
  
  return (
    <div style={{ 
      display: 'inline-flex', alignItems: 'center', gap: '0.4rem', 
      background: 'var(--bg-secondary)', padding: '0.3rem 0.5rem', 
      borderRadius: '6px', border: '1px solid var(--border)',
      flexShrink: 0
    }}>
      <div style={{ display: 'flex', gap: '2px', alignItems: 'flex-end', height: '10px' }}>
        <div style={{ width: '3px', height: '4px', background: color, borderRadius: '1px' }} />
        <div style={{ width: '3px', height: '7px', background: isHigh || isMed ? color : 'var(--border)', borderRadius: '1px' }} />
        <div style={{ width: '3px', height: '10px', background: isHigh ? color : 'var(--border)', borderRadius: '1px' }} />
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.05em', color: 'var(--text-2)' }}>
        {level.toUpperCase()}
      </span>
    </div>
  );
}

export function PolicyCards() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeAction = ACTIONS[activeIndex];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      background: 'rgba(0,0,0,0.4)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2.5fr' }}>
        
        {/* Left Side: Navigation List */}
        <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.01)' }}>
          {ACTIONS.map((a, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={a.title}
                onClick={() => setActiveIndex(idx)}
                style={{
                  padding: '1.25rem 1.5rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  borderBottom: '1px solid rgba(255,255,255,0.03)',
                  background: isActive ? `linear-gradient(90deg, ${a.color}10 0%, transparent 100%)` : 'transparent',
                  borderLeft: isActive ? `3px solid ${a.color}` : '3px solid transparent',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{ 
                  opacity: isActive ? 1 : 0.4, 
                  transition: 'opacity 0.3s', 
                  display: 'flex',
                  filter: isActive ? `drop-shadow(0 0 8px ${a.color})` : 'none'
                }}>
                  {a.icon}
                </div>
                <div style={{ 
                  color: isActive ? 'var(--text-1)' : 'var(--text-3)', 
                  fontWeight: isActive ? 500 : 400,
                  fontSize: '0.9rem',
                  letterSpacing: '0.02em'
                }}>
                  {a.title}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Details Panel */}
        <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem' }}>
            <h3 className="heading-md" style={{ color: 'var(--text-1)', margin: 0 }}>
              {activeAction.title}
            </h3>
            <GlassBadge variant={activeAction.confidence === 'High' ? 'cyan' : 'indigo'} pulse={activeAction.confidence === 'High'}>
              {activeAction.confidence.toUpperCase()} CONFIDENCE
            </GlassBadge>
          </div>

          <div>
            <div className="mono" style={{ color: 'var(--text-3)', marginBottom: '1rem', fontSize: '0.65rem', letterSpacing: '0.1em' }}>
              ATTRIBUTION EVIDENCE VECTORS
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {activeAction.evidence.map(e => (
                <div key={e} className="mono" style={{
                  fontSize: '0.7rem',
                  color: 'var(--text-1)',
                  background: 'rgba(255,255,255,0.03)',
                  padding: '0.4rem 0.85rem',
                  borderRadius: '100px',
                  border: `1px solid rgba(255,255,255,0.1)`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: `0 0 10px ${activeAction.color}15`
                }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: activeAction.color, boxShadow: `0 0 6px ${activeAction.color}` }} />
                  {e}
                </div>
              ))}
            </div>
          </div>

          <div style={{
            background: `linear-gradient(135deg, ${activeAction.color}10 0%, transparent 100%)`,
            border: `1px solid ${activeAction.color}30`,
            padding: '1.5rem',
            borderRadius: '12px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0, left: 0, bottom: 0, width: '3px',
              background: activeAction.color,
              boxShadow: `0 0 15px ${activeAction.color}`
            }} />
            <div className="mono" style={{ color: activeAction.color, marginBottom: '0.75rem', fontSize: '0.7rem', letterSpacing: '0.05em' }}>
              RECOMMENDED PROTOCOL
            </div>
            <p className="body-md" style={{ color: 'var(--text-2)', margin: 0, lineHeight: 1.6, fontWeight: 300 }}>
              {activeAction.action}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export function EvidenceSection() {
  const [weights, setWeights] = useState({ anomaly: 70, fire: 55, wind: 70, persistence: 60 });
  const score = Math.round((weights.anomaly + weights.fire + weights.wind + weights.persistence) / 4);
  const level = score >= 70 ? 'High' : score >= 45 ? 'Medium' : 'Low';
  
  const [activeEvidence, setActiveEvidence] = useState<number | null>(0);

  const controls: [keyof typeof weights, string][] = [
    ['anomaly', 'HCHO anomaly'],
    ['fire', 'Fire evidence'],
    ['wind', 'Wind alignment'],
    ['persistence', 'Persistence'],
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem', alignItems: 'start' }}>
      
      {/* Sleek Accordion for Evidence (Replaces bulky cards) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {EVIDENCE_CARDS.map((card, idx) => {
          const isActive = activeEvidence === idx;
          return (
            <div key={card.title} style={{
              background: isActive ? 'rgba(255,255,255,0.03)' : 'transparent',
              border: '1px solid',
              borderColor: isActive ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)',
              borderRadius: '8px',
              overflow: 'hidden',
              transition: 'all 0.3s ease'
            }}>
              <div 
                onClick={() => setActiveEvidence(isActive ? null : idx)}
                style={{ 
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                  padding: '1rem', cursor: 'pointer',
                  background: isActive ? 'transparent' : 'rgba(0,0,0,0.2)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '6px', height: '6px', borderRadius: '50%',
                    background: isActive ? 'var(--accent-cyan)' : 'var(--text-3)',
                    boxShadow: isActive ? '0 0 8px var(--accent-cyan)' : 'none'
                  }} />
                  <h3 className="heading-sm" style={{ margin: 0, color: isActive ? 'var(--text-1)' : 'var(--text-2)' }}>
                    {card.title}
                  </h3>
                </div>
                <GlassBadge variant={card.confidence === 'High' ? 'cyan' : 'indigo'}>
                  {card.confidence.toUpperCase()}
                </GlassBadge>
              </div>
              
              {isActive && (
                <div style={{ padding: '0 1rem 1rem 1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-2)', lineHeight: 1.6, margin: 0 }}>
                    {card.claim}
                  </p>
                  <div style={{ 
                    padding: '0.75rem', 
                    background: 'linear-gradient(90deg, rgba(56, 189, 248, 0.05) 0%, transparent 100%)',
                    borderLeft: '2px solid var(--accent-cyan)',
                    borderRadius: '4px'
                  }}>
                    <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--accent-cyan)', letterSpacing: '0.05em' }}>
                      TRUST NOTE // {card.note}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive confidence scorer */}
      <div style={{
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '16px',
        padding: '1.75rem',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div className="mono" style={{ color: 'var(--accent)', fontSize: '0.75rem', letterSpacing: '0.05em' }}>DEMO SCORING TERMINAL</div>
          <GlassBadge variant={level === 'High' ? 'cyan' : 'indigo'} pulse={level === 'High'}>
            {level.toUpperCase()}
          </GlassBadge>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {controls.map(([key, label]) => (
            <label key={key} style={{ display: 'block' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-2)' }}>{label}</span>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)' }}>{weights[key]}%</span>
              </div>
              <input
                type="range" min={0} max={100} value={weights[key]}
                onChange={(e) => setWeights((w) => ({ ...w, [key]: Number(e.target.value) }))}
                style={{
                  width: '100%', height: '4px', appearance: 'none',
                  background: `linear-gradient(90deg, var(--accent-cyan) ${weights[key]}%, rgba(255,255,255,0.05) ${weights[key]}%)`,
                  borderRadius: '2px', cursor: 'pointer', outline: 'none',
                  boxShadow: `0 0 8px rgba(56, 189, 248, 0.2)`
                }}
              />
            </label>
          ))}
        </div>
        <div style={{
          marginTop: '2rem',
          padding: '1.25rem',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '12px',
          textAlign: 'center',
        }}>
          <div className="mono" style={{ marginBottom: '0.75rem', color: 'var(--text-3)', fontSize: '0.7rem', letterSpacing: '0.1em' }}>COMPOSITE CONFIDENCE</div>
          <div style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: '3rem',
            color: score >= 70 ? 'var(--accent-cyan)' : 'var(--text-1)',
            textShadow: score >= 70 ? '0 0 20px rgba(56, 189, 248, 0.4)' : 'none'
          }}>
            {score}%
          </div>
        </div>
      </div>

    </div>
  );
}




const APPS = [
  { title: 'NCAP', desc: 'Track non-attainment cities toward national targets', icon: <MapPin size={28} color="var(--accent-cyan)" /> },
  { title: 'Urban Planning', desc: 'Site infrastructure away from chronic exposure', icon: <Building2 size={28} color="var(--accent)" /> },
  { title: 'Public Health', desc: 'Quantify exposure where no monitor exists', icon: <HeartPulse size={28} color="var(--accent-light)" /> },
  { title: 'Climate', desc: 'Link air quality to emissions & climate', icon: <Globe size={28} color="var(--accent-cyan)" /> },
  { title: 'ISRO Apps', desc: 'Operationalise INSAT-derived air quality', icon: <Satellite size={28} color="var(--accent)" /> },
  { title: 'Smart Cities', desc: 'Daily, hyperlocal air-quality intelligence', icon: <Building size={28} color="var(--accent-light)" /> },
];

export function FutureApps() {
  return (
    <div className="content-grid cols-3">
      {APPS.map((app) => (
        <div key={app.title} className="frost-card" style={{ textAlign: 'center', padding: '1.5rem' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{app.icon}</div>
          <h3 className="heading-sm" style={{ marginBottom: '0.5rem' }}>{app.title}</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.5 }}>{app.desc}</p>
        </div>
      ))}
    </div>
  );
}
