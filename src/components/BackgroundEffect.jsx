import React, { useEffect, useState } from 'react';

const BackgroundEffect = () => {
  const [speedLines, setSpeedLines] = useState([]);

  useEffect(() => {
    // Generate randomized vertical speed lines
    const lines = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${4 + Math.random() * 6}s`,
      opacity: 0.1 + Math.random() * 0.2,
      height: `${50 + Math.random() * 150}px`,
      width: `${1 + Math.random() * 2}px`
    }));
    setSpeedLines(lines);
  }, []);

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        background: 'radial-gradient(circle at 50% 50%, #0d111a 0%, #050608 100%)'
      }}
    >
      {/* Glow Orbs */}
      <div 
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-10%',
          width: '50vw',
          height: '50vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(57, 255, 20, 0.05) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'float 25s ease-in-out infinite'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '-10%',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.05) 0%, transparent 70%)',
          filter: 'blur(100px)',
          animation: 'float-delayed 30s ease-in-out infinite'
        }}
      />

      {/* Speed Lines */}
      {speedLines.map((line) => (
        <div
          key={line.id}
          style={{
            position: 'absolute',
            left: line.left,
            width: line.width,
            height: line.height,
            background: 'linear-gradient(to bottom, transparent, rgba(57, 255, 20, 0.6), transparent)',
            opacity: line.opacity,
            top: '-200px',
            animation: `speedLine ${line.duration} linear infinite`,
            animationDelay: line.delay
          }}
        />
      ))}
      
      {/* Scanline Effect overlay */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.15) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.02), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.02))',
          backgroundSize: '100% 4px, 6px 100%',
          zIndex: 2,
          opacity: 0.6
        }}
      />
    </div>
  );
};

export default BackgroundEffect;
