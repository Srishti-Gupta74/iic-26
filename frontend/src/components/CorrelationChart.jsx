import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Flame } from 'lucide-react';
import { fireHCHOCorrelation } from '../data/mockData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, RadialLinearScale, Title, Tooltip, Legend, Filler);

export default function CorrelationChart() {
  const data = {
    labels: fireHCHOCorrelation.map(d => d.month),
    datasets: [
      {
        type: 'line',
        label: 'HCHO Level (x10 ppb)',
        data: fireHCHOCorrelation.map(d => d.hchoLevel * 10),
        borderColor: '#06B6D4',
        backgroundColor: '#06B6D4',
        tension: 0.4,
        pointRadius: 6,
        yAxisID: 'y1',
      },
      {
        type: 'bar',
        label: 'Fire Count',
        data: fireHCHOCorrelation.map(d => d.fireCount),
        backgroundColor: 'rgba(139, 92, 246, 0.7)',
        borderColor: '#8B5CF6',
        borderWidth: 1,
        borderRadius: 6,
        yAxisID: 'y',
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    scales: {
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: 'Fire Count'
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        }
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        title: {
          display: true,
          text: 'HCHO Level (ppb)'
        },
        grid: {
          drawOnChartArea: false,
        },
      },
      x: {
        grid: {
          display: false,
        }
      }
    },
    plugins: {
      legend: {
        position: 'bottom',
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-violet-100 rounded-lg">
          <Flame className="w-5 h-5 text-violet-500" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">Fire-HCHO Correlation</h3>
      </div>
      <div className="flex-1 min-h-[300px]">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
