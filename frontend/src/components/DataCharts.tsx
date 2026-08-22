'use client';

import React from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js';
import { Radar, Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export function PollutantRadarChart() {
  const data = {
    labels: ['PM2.5', 'PM10', 'NOâ‚‚', 'SOâ‚‚', 'CO', 'Oâ‚ƒ'],
    datasets: [
      {
        label: 'Post-Monsoon Peak (Nov)',
        data: [96, 84, 78, 52, 48, 66],
        backgroundColor: '#7c3aed',
        borderRadius: 4,
        barPercentage: 0.7,
        categoryPercentage: 0.8
      },
      {
        label: 'Monsoon Baseline (Jul)',
        data: [35, 42, 30, 22, 20, 45],
        backgroundColor: '#38bdf8',
        borderRadius: 4,
        barPercentage: 0.7,
        categoryPercentage: 0.8
      },
    ],
  };

  const options = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.05)', drawBorder: false },
        ticks: { color: '#94a3b8', font: { family: 'var(--font-mono)', size: 10 } }
      },
      y: {
        grid: { display: false, drawBorder: false },
        ticks: { color: '#e2e8f0', font: { family: 'var(--font-mono)', size: 11, weight: 'bold' } }
      }
    },
    plugins: {
      legend: {
        position: 'top' as const,
        align: 'end' as const,
        labels: {
          color: '#94a3b8',
          usePointStyle: true,
          boxWidth: 8,
          boxHeight: 8,
          font: { family: 'var(--font-mono)', size: 10 }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15,23,42,0.9)',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        titleFont: { family: 'var(--font-mono)' },
        bodyFont: { family: 'var(--font-mono)' }
      }
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', minHeight: '300px' }}>
      <Bar data={data} options={options as any} />
    </div>
  );
}

export function ModelValidationChart() {
  const data = {
    labels: ['PM2.5', 'PM10', 'NOâ‚‚', 'Oâ‚ƒ', 'SOâ‚‚', 'CO'],
    datasets: [
      {
        label: 'Random Forest (Random CV)',
        data: [0.53, 0.58, 0.71, 0.66, 0.46, 0.69],
        backgroundColor: '#7c3aed',
        borderRadius: 6,
      },
      {
        label: 'CNN-LSTM (Deep Learner)',
        data: [0.81, 0.79, 0.91, 0.26, 0.07, 0.58],
        backgroundColor: '#38bdf8',
        borderRadius: 6,
      },
      {
        label: 'Spatial CV (Honest Floor)',
        data: [0.03, 0.02, -0.15, 0.05, -0.96, 0.19],
        backgroundColor: '#a78bfa',
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#64748b',
          font: { family: 'JetBrains Mono', size: 10 },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#1e293b', font: { family: 'Space Grotesk', size: 11 } },
      },
      y: {
        grid: { color: 'rgba(100, 116, 139, 0.12)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 10 } },
        min: -1.0,
        max: 1.0,
      },
    },
  };

  return (
    <div style={{ height: '280px' }}>
      <Bar data={data} options={options as any} />
    </div>
  );
}

export function DiurnalDiurnalLineChart() {
  const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);

  const data = {
    labels: hours,
    datasets: [
      {
        label: 'PM2.5 (Âµg/mÂ³)',
        data: [180, 195, 210, 225, 240, 230, 210, 175, 140, 120, 105, 95, 90, 88, 92, 105, 130, 160, 190, 215, 230, 220, 200, 185],
        borderColor: '#ff2a5f',
        backgroundColor: 'rgba(255, 42, 95, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'NOâ‚‚ (Âµg/mÂ³)',
        data: [45, 40, 38, 35, 42, 58, 85, 98, 82, 65, 50, 42, 38, 36, 40, 52, 78, 95, 102, 90, 75, 62, 54, 48],
        borderColor: '#7c3aed',
        backgroundColor: 'transparent',
        tension: 0.4,
      },
      {
        label: 'Oâ‚ƒ (Âµg/mÂ³)',
        data: [15, 12, 10, 8, 10, 15, 25, 42, 68, 92, 110, 125, 130, 128, 115, 95, 70, 48, 30, 22, 18, 16, 15, 15],
        borderColor: '#ffd600',
        backgroundColor: 'transparent',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#64748b',
          font: { family: 'JetBrains Mono', size: 10 },
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(100, 116, 139, 0.08)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 9 }, maxTicksLimit: 12 },
      },
      y: {
        grid: { color: 'rgba(100, 116, 139, 0.12)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 10 } },
      },
    },
  };

  return (
    <div style={{ height: '260px' }}>
      <Line data={data} options={options as any} />
    </div>
  );
}

