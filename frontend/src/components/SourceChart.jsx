import React from 'react';
import { PolarArea } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Target } from 'lucide-react';
import { sourceRegions } from '../data/mockData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler);

export default function SourceChart() {
  const data = {
    labels: Object.keys(sourceRegions),
    datasets: [
      {
        label: 'Contribution %',
        data: Object.values(sourceRegions).map(r => r.contribution),
        backgroundColor: [
          'rgba(139, 92, 246, 0.7)', // Violet
          'rgba(217, 70, 239, 0.7)', // Neon Pink/Magenta
          'rgba(6, 182, 212, 0.7)',  // Cyan
          'rgba(16, 185, 129, 0.7)', // Emerald
        ],
        borderColor: [
          '#8B5CF6',
          '#D946EF',
          '#06B6D4',
          '#10B981',
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
        }
      }
    },
    scales: {
      r: {
        ticks: {
          display: false
        },
        grid: {
          color: 'rgba(0,0,0,0.05)'
        }
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-violet-100 rounded-lg">
          <Target className="w-5 h-5 text-violet-500" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">Source Region Contribution</h3>
      </div>
      <div className="flex-1 min-h-[300px]">
        <PolarArea data={data} options={options} />
      </div>
    </div>
  );
}
