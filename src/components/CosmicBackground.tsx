import React, { useEffect, useState } from 'react';

const CosmicBackground: React.FC = () => {
  const [stars, setStars] = useState<{ id: number; top: number; left: number; size: number; duration: number; delay: number }[]>([]);
  const [comets, setComets] = useState<{ id: number; top: number; left: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate static twinkling stars
    const newStars = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      duration: Math.random() * 6 + 6, // 6s to 12s
      delay: Math.random() * 5
    }));
    setStars(newStars);

    // Generate occasional comets with staggered delays
    const newComets = Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100 - 50, // Start higher up to fall across screen
      left: Math.random() * 100 - 50,
      duration: Math.random() * 10 + 15, // 15s to 25s
      delay: i === 0 ? 0 : i * 4 + Math.random() * 5 // First one instant, others spaced out
    }));
    setComets(newComets);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none" style={{ background: '#050008' }}>
      {/* Deep breathing nebula background */}
      <div className="absolute inset-0 animate-breathe" style={{ willChange: 'opacity, transform' }}>
        <div className="absolute top-[10%] left-[10%] w-[60vw] h-[60vw] rounded-full animate-pulse-slow" 
             style={{ background: 'radial-gradient(circle, rgba(153,0,77,0.15) 0%, transparent 60%)', willChange: 'opacity' }}></div>
        <div className="absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] rounded-full animate-pulse-slow" 
             style={{ background: 'radial-gradient(circle, rgba(76,29,149,0.15) 0%, transparent 60%)', animationDelay: '3s', willChange: 'opacity' }}></div>
      </div>

      {/* Twinkling Stars */}
      <div className="absolute inset-0">
        {stars.map(star => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              willChange: 'transform, opacity'
            }}
          />
        ))}
      </div>

      {/* Falling Comets */}
      <div className="absolute inset-0">
        {comets.map(comet => (
          <div
            key={comet.id}
            className="absolute h-[2px] w-[150px] animate-comet"
            style={{
              top: `${comet.top}%`,
              left: `${comet.left}%`,
              background: 'linear-gradient(90deg, transparent 0%, rgba(153,0,77,0.8) 60%, rgba(255,255,255,1) 100%)',
              animationDuration: `${comet.duration}s`,
              animationDelay: `${comet.delay}s`,
              willChange: 'transform, opacity'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default CosmicBackground;