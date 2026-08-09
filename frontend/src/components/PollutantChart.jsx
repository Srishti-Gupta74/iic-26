import React from 'react';
import { Doughnut } from 'react-chartjs-2';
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
import { PieChart } from 'lucide-react';
import { pollutantComposition } from '../data/mockData';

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

export default function PollutantChart() {
  const data = {
    labels: ['PM2.5', 'PM10', 'NO₂', 'O₃', 'CO', 'SO₂'],
    datasets: [
      {
        data: [
          pollutantComposition.pm25,
          pollutantComposition.pm10,
          pollutantComposition.no2,
          pollutantComposition.o3,
          pollutantComposition.co,
          pollutantComposition.so2,
        ],
        backgroundColor: [
          '#8B5CF6', // Violet
          '#06B6D4', // Cyan
          '#D946EF', // Neon Pink/Magenta
          '#10B981', // Emerald
          '#2563EB', // Electric Blue
          '#F59E0B', // Golden Amber/Yellow
        ],
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'right',
        labels: {
          usePointStyle: true,
          boxWidth: 8,
          padding: 20,
        },
      },
    },
  };

  return (
    <div className="bg-white border border-purple-100 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-purple-300 transition-all duration-300 relative overflow-hidden group">
      {/* Subtle orbital decoration */}
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-cyan-50 to-transparent opacity-60 rounded-tr-full -z-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none" />

      <div className="flex items-center gap-2 mb-6 relative z-10">
        <PieChart className="w-5 h-5 text-cyan-500 group-hover:text-purple-500 transition-colors duration-300" />
        <h3 className="text-lg font-semibold text-gray-800">Pollutant Composition</h3>
      </div>
      <div className="h-72 w-full relative z-10">
        <Doughnut data={data} options={options} />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none -translate-x-12">
           <span className="text-sm font-medium text-gray-500">Overall</span>
        </div>
      </div>
    </div>
  );
}
