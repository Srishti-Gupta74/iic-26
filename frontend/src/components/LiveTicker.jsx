import React from 'react';
import { liveUpdate } from '../data/mockData';

export default function LiveTicker() {
  const defaultData = {
    delhiAqi: 342,
    worstCity: 'Patna (412)',
    trend: 'Worsening',
    activeFires: 142
  };

  const data = liveUpdate || defaultData;

  return (
    <div className="w-full bg-gradient-to-r from-purple-600 to-indigo-700 text-white overflow-hidden py-2.5 shadow-md flex items-center relative z-20">
      <div className="flex-shrink-0 flex items-center gap-2 px-4 md:px-6 border-r border-white/20 font-bold text-sm tracking-wider whitespace-nowrap bg-purple-700/50 z-10 h-full absolute left-0 backdrop-blur-sm">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
        </span>
        LIVE SPACE FEED
      </div>
      
      <div className="flex-1 overflow-hidden pl-[180px] md:pl-[200px]">
        <div className="flex animate-[scroll_20s_linear_infinite] whitespace-nowrap items-center gap-12 text-sm font-medium">
          <div className="flex items-center gap-2">
            <span className="text-white/70">Delhi Current AQI:</span>
            <span className="bg-white/20 px-2 py-0.5 rounded text-white font-bold">{data.delhiAqi}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/70">Worst Affected:</span>
            <span className="text-white font-bold">{data.worstCity}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/70">National Trend:</span>
            <span className="text-white font-bold">{data.trend}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/70">Active Stubble Fires:</span>
            <span className="bg-rose-500/80 px-2 py-0.5 rounded text-white font-bold">🔥 {data.activeFires}</span>
          </div>
          {/* Duplicate for seamless scrolling loop */}
          <div className="flex items-center gap-2">
            <span className="text-white/70">Delhi Current AQI:</span>
            <span className="bg-white/20 px-2 py-0.5 rounded text-white font-bold">{data.delhiAqi}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/70">Worst Affected:</span>
            <span className="text-white font-bold">{data.worstCity}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/70">National Trend:</span>
            <span className="text-white font-bold">{data.trend}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/70">Active Stubble Fires:</span>
            <span className="bg-rose-500/80 px-2 py-0.5 rounded text-white font-bold">🔥 {data.activeFires}</span>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
}
