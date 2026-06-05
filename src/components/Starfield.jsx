import React, { useEffect, useState } from 'react';

export const Starfield = () => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const starCount = 80;
    const generatedStars = [];

    for (let i = 0; i < starCount; i++) {
      const size = (Math.random() * 2 + 0.5).toFixed(1);
      const top = (Math.random() * 100).toFixed(1);
      const left = (Math.random() * 100).toFixed(1);
      const duration = (2 + Math.random() * 3).toFixed(1);
      const opacity = (0.4 + Math.random() * 0.5).toFixed(2);
      const delay = (Math.random() * 4).toFixed(1);

      generatedStars.push({
        id: i,
        style: {
          position: 'absolute',
          background: 'white',
          borderRadius: '50%',
          width: `${size}px`,
          height: `${size}px`,
          top: `${top}%`,
          left: `${left}%`,
          animation: `twinkle ${duration}s ease-in-out infinite ${delay}s`,
          '--o': opacity
        }
      });
    }

    setStars(generatedStars);
  }, []);

  return (
    <div className="sf" id="sf" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
      {stars.map(star => (
        <div key={star.id} className="sd" style={star.style} />
      ))}
    </div>
  );
};
