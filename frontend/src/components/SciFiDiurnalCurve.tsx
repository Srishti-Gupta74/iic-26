'use client';

import React from 'react';
import {
  Chart as ChartJS,
  PointElement,
  LineElement,
  Tooltip,
  CategoryScale,
  LinearScale,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  PointElement,
  LineElement,
  Tooltip,
  CategoryScale,
  LinearScale,
  Filler
);

export function SciFiDiurnalCurve() {
  const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);
  
  // Highlighting specific ticks
  const tickLabels = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'];

  const data = {
    labels: hours,
    datasets: [
      {
        label: 'PM2.5 (µg/m³)',
        data: [180, 195, 210, 225, 241, 230, 210, 175, 140, 120, 105, 95, 90, 88, 92, 105, 130, 160, 190, 215, 230, 220, 200, 185],
        borderColor: '#ff2a5f',
        backgroundColor: 'rgba(255, 42, 95, 0.0)',
        borderWidth: 2.5,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointBackgroundColor: '#ff2a5f',
      },
      {
        label: 'NO₂ (µg/m³)',
        data: [45, 40, 38, 35, 42, 58, 85, 98, 82, 65, 50, 42, 38, 36, 40, 52, 78, 95, 103, 90, 75, 62, 54, 48],
        borderColor: '#a855f7',
        borderWidth: 2.5,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointBackgroundColor: '#a855f7',
      },
      {
        label: 'O₃ (µg/m³)',
        data: [15, 12, 10, 8, 10, 15, 25, 42, 68, 92, 110, 125, 129, 128, 115, 95, 70, 48, 30, 22, 18, 16, 15, 15],
        borderColor: '#fcd34d',
        borderWidth: 2.5,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointBackgroundColor: '#fcd34d',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(9, 9, 11, 0.95)',
        titleFont: { family: 'var(--font-mono)', size: 13 },
        bodyFont: { family: 'var(--font-mono)', size: 12 },
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
        ticks: { 
          color: '#64748b', 
          font: { family: 'var(--font-mono)', size: 10 },
          callback: function(this: any, val: any, index: number): string {
            const label = this.getLabelForValue(val as number);
            return tickLabels.includes(label) ? label : '';
          }
        },
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
        ticks: { color: '#64748b', font: { family: 'var(--font-mono)', size: 10 }, stepSize: 65, max: 260 },
        beginAtZero: true,
      },
    },
  };

  return (
    <div style={{ padding: '1rem', background: 'transparent', position: 'relative' }}>
      
      {/* Header Info */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div className="label" style={{ color: '#a855f7', marginBottom: '0.75rem', letterSpacing: '0.15em' }}>DIURNAL DYNAMICS</div>
        <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.85rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
          24-Hour Pollutant <br />Cycle <span style={{ color: '#d8b4fe' }}>(Diurnal Curve).</span>
        </h2>
        <p style={{ color: '#94a3b8', fontSize: '0.85rem', maxWidth: '520px', lineHeight: 1.6 }}>
          Diurnal variation shows nighttime PM2.5 boundary-layer trapping and afternoon photochemical ozone peaks.
        </p>
      </div>

      {/* Chart Card */}
      <div style={{ 
        position: 'relative', 
        border: '1px solid rgba(255,255,255,0.08)', 
        borderRadius: '12px', 
        background: 'rgba(20,20,25,0.4)',
        padding: '1.5rem',
      }}>
        {/* Corner Brackets */}
        <div style={{ position: 'absolute', top: 15, left: 15, width: 15, height: 15, borderTop: '2px solid rgba(255,255,255,0.2)', borderLeft: '2px solid rgba(255,255,255,0.2)' }} />
        <div style={{ position: 'absolute', top: 15, right: 15, width: 15, height: 15, borderTop: '2px solid rgba(255,255,255,0.2)', borderRight: '2px solid rgba(255,255,255,0.2)' }} />
        <div style={{ position: 'absolute', bottom: 15, left: 15, width: 15, height: 15, borderBottom: '2px solid rgba(255,255,255,0.2)', borderLeft: '2px solid rgba(255,255,255,0.2)' }} />
        <div style={{ position: 'absolute', bottom: 15, right: 15, width: 15, height: 15, borderBottom: '2px solid rgba(255,255,255,0.2)', borderRight: '2px solid rgba(255,255,255,0.2)' }} />

        {/* Custom Legend */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', padding: '0 2rem' }}>
          <div style={{ display: 'flex', gap: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>
              <div style={{ width: '18px', height: '3px', background: '#ff2a5f', borderRadius: '2px' }} /> PM2.5 (µg/m³)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>
              <div style={{ width: '18px', height: '3px', background: '#a855f7', borderRadius: '2px' }} /> NO₂ (µg/m³)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>
              <div style={{ width: '18px', height: '3px', background: '#fcd34d', borderRadius: '2px' }} /> O₃ (µg/m³)
            </div>
          </div>
          <div style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: '#64748b', letterSpacing: '0.1em' }}>
            SRC: CPCB × INSAT-3D - 30M CYCLE
          </div>
        </div>

        {/* Chart Area */}
        <div style={{ position: 'relative', height: '360px', width: '100%', zIndex: 10 }}>
          
          {/* Annotation: Boundary-layer trapping */}
          <div style={{ 
            position: 'absolute', top: 0, bottom: '25px', left: '8%', width: '22%', 
            background: 'rgba(255, 42, 95, 0.04)', borderLeft: '1px dashed rgba(255, 42, 95, 0.15)', borderRight: '1px dashed rgba(255, 42, 95, 0.15)',
            display: 'flex', justifyContent: 'center', zIndex: -1
          }}>
            <div style={{ color: '#ff2a5f', fontSize: '0.55rem', fontFamily: 'var(--font-mono)', fontWeight: 700, marginTop: '1.5rem', letterSpacing: '0.05em' }}>
              BOUNDARY-LAYER TRAPPING
            </div>
          </div>

          {/* Annotation: Photochemical window */}
          <div style={{ 
            position: 'absolute', top: 0, bottom: '25px', left: '42%', width: '25%', 
            background: 'rgba(252, 211, 77, 0.04)', borderLeft: '1px dashed rgba(252, 211, 77, 0.15)', borderRight: '1px dashed rgba(252, 211, 77, 0.15)',
            display: 'flex', justifyContent: 'center', zIndex: -1
          }}>
            <div style={{ color: '#fcd34d', fontSize: '0.55rem', fontFamily: 'var(--font-mono)', fontWeight: 700, marginTop: '1.5rem', letterSpacing: '0.05em' }}>
              PHOTOCHEMICAL WINDOW
            </div>
          </div>

          <Line data={data} options={options as any} />
        </div>

        {/* Footer Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.05)', marginTop: '2rem', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.75rem', background: '#09090b' }}>
            <div className="label" style={{ color: '#64748b', marginBottom: '0.5rem' }}>PM2.5 PEAK</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 700, color: '#ff2a5f', fontFamily: 'var(--font-mono)' }}>241</span>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>µg/m³</span>
            </div>
            <div className="mono" style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.35rem' }}>04:00 IST</div>
          </div>
          
          <div style={{ padding: '1.25rem 1.75rem', background: '#09090b' }}>
            <div className="label" style={{ color: '#64748b', marginBottom: '0.5rem' }}>NO₂ PEAK</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 700, color: '#a855f7', fontFamily: 'var(--font-mono)' }}>103</span>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>µg/m³</span>
            </div>
            <div className="mono" style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.35rem' }}>18:00 IST</div>
          </div>
          
          <div style={{ padding: '1.25rem 1.75rem', background: '#09090b' }}>
            <div className="label" style={{ color: '#64748b', marginBottom: '0.5rem' }}>O₃ PEAK</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 700, color: '#fcd34d', fontFamily: 'var(--font-mono)' }}>129</span>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>µg/m³</span>
            </div>
            <div className="mono" style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.35rem' }}>12:00 IST</div>
          </div>
        </div>

      </div>
    </div>
  );
}


