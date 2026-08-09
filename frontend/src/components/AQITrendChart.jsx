import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { BarChart3 } from 'lucide-react';
import { weeklyTrend } from '../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function AQITrendChart() {
  const data = {
    labels: weeklyTrend.labels,
    datasets: [
      {
        label: 'Delhi',
        data: weeklyTrend.datasets.delhi,
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139, 92, 246, 0.15)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
      },
      {
        label: 'Mumbai',
        data: weeklyTrend.datasets.mumbai,
        borderColor: '#06B6D4',
        backgroundColor: 'rgba(6, 182, 212, 0.15)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
      },
      {
        label: 'Kolkata',
        data: weeklyTrend.datasets.kolkata,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
      },
      {
        label: 'Bengaluru',
        data: weeklyTrend.datasets.bangalore,
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          boxWidth: 8,
        },
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'AQI Index',
        },
        grid: {
          color: 'rgba(0,0,0,0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
  };

  return (
    <div className="bg-white border border-purple-100 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-purple-300 transition-all duration-300 relative overflow-hidden group">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-50 to-cyan-50 opacity-50 rounded-full blur-3xl -z-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none" />
      
      <div className="flex items-center gap-2 mb-6 relative z-10">
        <BarChart3 className="w-5 h-5 text-purple-500" />
        <h3 className="text-lg font-semibold text-gray-800">AQI Trend — Last 7 Days</h3>
      </div>
      <div className="h-72 w-full relative z-10">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
