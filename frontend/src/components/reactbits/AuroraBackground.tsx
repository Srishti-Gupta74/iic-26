'use client';

import React from 'react';

export function AuroraBackground({ children }: { children?: React.ReactNode }) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
      }}
    >
      {/* Aurora Ambient Canvas Layers */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.5,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            left: '-10%',
            width: '60vw',
            height: '60vw',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 245, 212, 0.12) 0%, rgba(0, 242, 254, 0.04) 45%, transparent 70%)',
            filter: 'blur(80px)',
            animation: 'aurora-float 22s ease-in-out infinite alternate',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '30%',
            right: '-15%',
            width: '55vw',
            height: '55vw',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.05) 50%, transparent 75%)',
            filter: 'blur(90px)',
            animation: 'aurora-float-reverse 28s ease-in-out infinite alternate',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-10%',
            left: '20%',
            width: '50vw',
            height: '50vw',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124, 58, 237, 0.06) 0%, transparent 60%)',
            filter: 'blur(70px)',
            animation: 'aurora-pulse 16s ease-in-out infinite alternate',
          }}
        />
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>

      <style jsx global>{`
        @keyframes aurora-float {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, 60px) scale(1.1); }
          100% { transform: translate(-20px, 30px) scale(0.95); }
        }
        @keyframes aurora-float-reverse {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, -40px) scale(1.15); }
          100% { transform: translate(30px, -20px) scale(0.9); }
        }
        @keyframes aurora-pulse {
          0% { opacity: 0.3; transform: scale(0.9); }
          100% { opacity: 0.7; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}
