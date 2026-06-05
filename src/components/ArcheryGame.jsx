import React, { useState, useEffect, useRef } from 'react';
import { useAudio } from '../hooks/useAudio';

export const ArcheryGame = ({ onBack }) => {
  const { 
    playCorrectSound, 
    playWrongSound, 
    playPopSound, 
    playVictorySound 
  } = useAudio();

  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [history, setHistory] = useState([]); // Good deeds hit in this game

  // State to drive React rendering
  const [arrowState, setArrowState] = useState({ x: 50, y: 88, active: false });
  const [targetsState, setTargetsState] = useState([]);
  const [explosions, setExplosions] = useState([]); // array of { id, x, y }

  // Refs for real-time game loop calculations
  const arrowRef = useRef({ x: 50, y: 88, active: false });
  const targetsRef = useRef([]);

  const TARGET_POOL = [
    { emoji: '🪙', name: 'Sedekah', desc: 'Membantu sesama yang berkekurangan dengan ikhlas.', type: 'good' },
    { emoji: '🤝', name: 'Jujur', desc: 'Selalu berkata benar dan jujur, disukai Allah dan manusia.', type: 'good' },
    { emoji: '🕌', name: 'Sujud', desc: 'Mendirikan shalat wajib 5 waktu sebagai tiang agama.', type: 'good' },
    { emoji: '🤲', name: 'Doa', desc: 'Memohon kebaikan dan perlindungan hanya kepada Allah SWT.', type: 'good' },
    { emoji: '🌸', name: 'Bantu Orang', desc: 'Membantu orang tua dan teman yang sedang kesulitan.', type: 'good' },
    { emoji: '📖', name: 'Ngaji', desc: 'Membaca Al-Qur\'an setiap hari untuk menerangi hati.', type: 'good' },
    { emoji: '🤥', name: 'Bohong', desc: 'Berkata tidak jujur, perbuatan buruk yang dibenci Allah.', type: 'bad' },
    { emoji: '😤', name: 'Sombong', desc: 'Merasa diri paling hebat dan suka merendahkan orang lain.', type: 'bad' },
    { emoji: '😡', name: 'Marah', desc: 'Meluapkan amarah tanpa kendali yang berasal dari setan.', type: 'bad' },
    { emoji: '😴', name: 'Malas', desc: 'Menolak berbuat baik dan enggan belajar ilmu bermanfaat.', type: 'bad' }
  ];

  const getRandomTarget = (id, x, y, direction) => {
    const randomItem = TARGET_POOL[Math.floor(Math.random() * TARGET_POOL.length)];
    return {
      id,
      x,
      y,
      direction,
      speed: Math.random() * 0.8 + 0.9, // Speed between 0.9% and 1.7% per frame
      scale: Math.random() * 0.12 + 0.94,
      ...randomItem
    };
  };

  const initGame = () => {
    setScore(0);
    setLives(3);
    setIsGameFinished(false);
    setIsGameOver(false);
    setHistory([]);
    setExplosions([]);

    const initialTargets = [
      getRandomTarget(0, -10, 22, 1),   // Lane 1: left-to-right
      getRandomTarget(1, 110, 42, -1), // Lane 2: right-to-left
      getRandomTarget(2, -25, 62, 1)    // Lane 3: left-to-right
    ];

    targetsRef.current = initialTargets;
    setTargetsState(initialTargets);

    const initialArrow = { x: 50, y: 88, active: false };
    arrowRef.current = initialArrow;
    setArrowState(initialArrow);
    
    setGameStarted(true);
  };

  // Launch Arrow
  const releaseArrow = () => {
    if (!gameStarted || isGameFinished || isGameOver) return;
    if (arrowRef.current.active) return; // Wait until current arrow finishes

    playPopSound(); // Shoot trigger sound
    const newArrow = { x: 50, y: 88, active: true };
    arrowRef.current = newArrow;
    setArrowState(newArrow);
  };

  // Handle collision hit
  const handleHit = (target) => {
    if (target.type === 'good') {
      playCorrectSound();
      setScore(prev => {
        const nextScore = prev + 1;
        if (nextScore >= 5) {
          setIsGameFinished(true);
          playVictorySound();
        }
        return nextScore;
      });
      // Add to unique history of good deeds hit
      setHistory(prev => {
        if (prev.some(item => item.name === target.name)) return prev;
        return [...prev, { emoji: target.emoji, name: target.name, desc: target.desc }];
      });
    } else {
      playWrongSound();
      setLives(prev => {
        const nextLives = prev - 1;
        if (nextLives <= 0) {
          setIsGameOver(true);
        }
        return nextLives;
      });
      // Shake screen feedback
      const screenEl = document.getElementById('archery-canvas');
      if (screenEl) {
        screenEl.classList.add('shake-anim');
        setTimeout(() => screenEl.classList.remove('shake-anim'), 500);
      }
    }
  };

  // Real-Time Game Loop
  useEffect(() => {
    if (isGameFinished || isGameOver || !gameStarted) return;

    const interval = setInterval(() => {
      // 1. Move arrow
      let hit = false;
      let hitTarget = null;
      let newArrow = { ...arrowRef.current };

      if (newArrow.active) {
        newArrow.y -= 4.2; // Arrow Speed
        if (newArrow.y < 3) {
          newArrow.active = false;
          newArrow.y = 88;
        }
      }
      arrowRef.current = newArrow;
      setArrowState({ ...newArrow });

      // 2. Move targets & detect collision
      const currentArrow = newArrow;
      const updatedTargets = targetsRef.current.map(t => {
        let newX = t.x + t.speed * t.direction;
        
        // Reset position when offscreen
        if (t.direction === 1 && newX > 115) {
          return getRandomTarget(t.id, -15, t.y, 1);
        } else if (t.direction === -1 && newX < -15) {
          return getRandomTarget(t.id, 115, t.y, -1);
        }

        // Collision Check
        if (currentArrow.active && !hit) {
          const dx = currentArrow.x - newX;
          const dy = currentArrow.y - t.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 7.8) { // Hit radius
            hit = true;
            hitTarget = t;
            
            // Spawn pop explosion visual
            const expId = Date.now();
            setExplosions(prev => [...prev, { id: expId, x: `${newX}%`, y: `${t.y}%`, emoji: t.emoji }]);
            setTimeout(() => {
              setExplosions(prev => prev.filter(e => e.id !== expId));
            }, 350);

            // Return new replacement target
            return getRandomTarget(t.id, t.direction === 1 ? -15 : 115, t.y, t.direction);
          }
        }

        return { ...t, x: newX };
      });

      targetsRef.current = updatedTargets;
      setTargetsState(updatedTargets);

      // 3. Resolve hit logic outside map loop to prevent state syncing issues
      if (hit && hitTarget) {
        handleHit(hitTarget);
        // Reset Arrow
        const resetArrow = { x: 50, y: 88, active: false };
        arrowRef.current = resetArrow;
        setArrowState(resetArrow);
      }
    }, 25); // 40 FPS

    return () => clearInterval(interval);
  }, [gameStarted, isGameFinished, isGameOver]);

  return (
    <div className="screen play-screen active" style={{ display: 'flex', flexDirection: 'column', minHeight: '90vh', padding: '20px' }}>
      
      {/* HEADER BAR */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
        <button 
          onClick={gameStarted ? () => setGameStarted(false) : onBack}
          style={{
            fontFamily: "'Baloo 2', cursive",
            fontSize: '12px',
            padding: '6px 14px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '50px',
            color: 'white',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          ← {gameStarted ? 'Keluar Game' : 'Pusat Bermain'}
        </button>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '20px', fontWeight: 800, color: '#FFD700' }}>
          🏹 Memanah Kebaikan
        </div>
        <div style={{ width: '70px' }} />
      </div>

      {/* GAME MENU / START */}
      {!gameStarted && (
        <div className="game-menu" style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          textAlign: 'center',
          gap: '15px',
          maxWidth: '480px',
          margin: '0 auto',
          padding: '20px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '24px',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          animation: 'qBounceIn 0.5s ease-out'
        }}>
          <span style={{ fontSize: '64px', display: 'block', animation: 'flanim 3s ease-in-out infinite' }}>🏹</span>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '24px', color: '#FFD700', margin: 0 }}>Memanah Kebaikan</h2>
          <p style={{ fontSize: '13px', lineHeight: 1.5, color: 'rgba(255,255,255,0.7)', margin: '0 10px 10px' }}>
            Lepaskan anak panah dan bidik balon **Perbuatan Baik**! Hindari membidik balon **Perbuatan Buruk** agar nyawamu tidak berkurang! ❤️
          </p>

          <button 
            onClick={initGame}
            className="startbtn"
            style={{ 
              width: '100%', 
              background: 'linear-gradient(135deg, #10B981, #059669)',
              color: 'white',
              fontWeight: 800,
              fontSize: '15px',
              padding: '12px 0',
              boxShadow: '0 4px 15px rgba(16,185,129,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            🏹 Mulai Bermain 🎮
          </button>
        </div>
      )}

      {/* ACTIVE GAME INTERFACE */}
      {gameStarted && !isGameFinished && !isGameOver && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '480px', margin: '0 auto' }}>
          
          {/* STATS BAR */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            width: '100%', 
            padding: '10px 16px', 
            background: 'rgba(255,255,255,0.05)', 
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '16px',
            marginBottom: '15px',
            fontSize: '14px',
            fontWeight: 700
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              🎯 Skor Kebaikan: <strong style={{ color: '#10B981' }}>{score} / 5</strong>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              Nyawa: {Array.from({ length: 3 }).map((_, idx) => (
                <span 
                  key={idx} 
                  style={{ 
                    fontSize: '14px', 
                    opacity: idx < lives ? 1 : 0.22,
                    filter: idx < lives ? 'none' : 'grayscale(1)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  ❤️
                </span>
              ))}
            </span>
          </div>

          {/* MAIN SKY ARCHERY CANVAS */}
          <div 
            id="archery-canvas"
            style={{
              width: '100%',
              height: '350px',
              background: 'linear-gradient(180deg, #070F2B, #1B1A55)',
              border: '2px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '24px',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
              userSelect: 'none',
              marginBottom: '20px'
            }}
          >
            {/* Visual clouds */}
            <div style={{ position: 'absolute', top: '10%', left: '12%', fontSize: '24px', opacity: 0.08, pointerEvents: 'none' }}>☁️</div>
            <div style={{ position: 'absolute', top: '35%', right: '8%', fontSize: '32px', opacity: 0.05, pointerEvents: 'none' }}>☁️</div>

            {/* Target Bubbles */}
            {targetsState.map((t) => (
              <div
                key={t.id}
                style={{
                  position: 'absolute',
                  left: `${t.x}%`,
                  top: `${t.y}%`,
                  transform: `translate(-50%, -50%) scale(${t.scale})`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  pointerEvents: 'none',
                  transition: 'transform 0.1s ease'
                }}
              >
                {/* Glassmorphic Balloon */}
                <div style={{
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                  background: t.type === 'good' 
                    ? 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.22) 0%, transparent 25%), rgba(16, 185, 129, 0.15)'
                    : 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.2) 0%, transparent 25%), rgba(239, 68, 68, 0.12)',
                  border: t.type === 'good' ? '2px solid #10B981' : '2px solid #EF4444',
                  boxShadow: t.type === 'good' ? '0 0 12px rgba(16,185,129,0.3)' : '0 0 10px rgba(239,68,68,0.2)'
                }}>
                  {t.emoji}
                </div>
                {/* Text Label underneath */}
                <span style={{ 
                  fontSize: '9.5px', 
                  fontWeight: 800, 
                  color: 'white', 
                  background: 'rgba(0,0,0,0.4)', 
                  padding: '1px 5px', 
                  borderRadius: '4px',
                  marginTop: '4px',
                  whiteSpace: 'nowrap'
                }}>
                  {t.name}
                </span>
              </div>
            ))}

            {/* Flying Magical Arrow */}
            {arrowState.active && (
              <div
                style={{
                  position: 'absolute',
                  left: `${arrowState.x}%`,
                  top: `${arrowState.y}%`,
                  transform: 'translate(-50%, -50%)',
                  width: '3px',
                  height: '35px',
                  background: 'linear-gradient(180deg, #FFD700, #FF8C42)',
                  borderRadius: '2px',
                  boxShadow: '0 0 8px #FFD700'
                }}
              >
                {/* Arrow tip */}
                <div style={{
                  position: 'absolute',
                  top: '-6px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 0,
                  height: 0,
                  borderLeft: '5px solid transparent',
                  borderRight: '5px solid transparent',
                  borderBottom: '7px solid #FFD700'
                }} />
              </div>
            )}

            {/* Standing Bow at bottom */}
            <div style={{
              position: 'absolute',
              bottom: '4%',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '38px',
              animation: !arrowState.active ? 'balloonBob 4s infinite ease-in-out' : 'none'
            }}>
              🏹
            </div>

            {/* Explosion effects */}
            {explosions.map((exp) => (
              <div
                key={exp.id}
                style={{
                  position: 'absolute',
                  left: exp.x,
                  top: exp.y,
                  transform: 'translate(-50%, -50%)',
                  fontSize: '34px',
                  animation: 'foundPop 0.35s ease-out forwards',
                  pointerEvents: 'none'
                }}
              >
                💥
              </div>
            ))}
          </div>

          {/* ACTION LAUNCH BUTTON */}
          <button
            onClick={releaseArrow}
            disabled={arrowState.active}
            className="quiz-next-btn"
            style={{
              width: '100%',
              marginTop: 0,
              padding: '14px 0',
              fontSize: '18px',
              fontWeight: 800,
              background: arrowState.active 
                ? 'rgba(255,255,255,0.06)' 
                : 'linear-gradient(135deg, #FFD700, #FF8C42)',
              color: arrowState.active ? 'rgba(255,255,255,0.3)' : 'white',
              border: arrowState.active ? '1px solid rgba(255,255,255,0.1)' : 'none',
              boxShadow: arrowState.active ? 'none' : '0 6px 20px rgba(255, 140, 66, 0.4)',
              cursor: arrowState.active ? 'not-allowed' : 'pointer'
            }}
          >
            {arrowState.active ? '⚡ Meluncur...' : '🏹 LEPAS PANAH! 🎯'}
          </button>
        </div>
      )}

      {/* VICTORY SCREEN OVERLAY */}
      {isGameFinished && (
        <div className="quiz-overlay" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="quiz-card" style={{ padding: '30px 22px', textAlign: 'center', animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
            <div style={{ fontSize: '64px', animation: 'flanim 3s ease-in-out infinite' }}>🏆</div>
            <h2 className="quiz-title" style={{ marginTop: '12px', fontSize: '26px', color: '#FFD700' }}>Subhanallah!</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', margin: '8px 0 16px 0', lineHeight: 1.5 }}>
              Hebat sekali! Kamu berhasil memanah 5 Target Kebaikan dengan sisa nyawa <strong>{lives} hati</strong>! 🌟
            </p>

            {/* List of Good Deeds Hit with descriptions */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1.5px solid #10B98155',
              borderRadius: '16px',
              padding: '12px 14px',
              textAlign: 'left',
              marginBottom: '20px',
              maxHeight: '170px',
              overflowY: 'auto'
            }}>
              <div style={{ fontWeight: 800, color: '#10B981', marginBottom: '8px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>📖</span>
                <span>Kebaikan yang Kamu Bbidik:</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {history.map((item, idx) => (
                  <div key={idx} style={{ fontSize: '11.5px', lineHeight: 1.4 }}>
                    <strong style={{ color: '#FBBF24' }}>{item.emoji} {item.name}:</strong> <span style={{ opacity: 0.85 }}>{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <button 
              className="quiz-next-btn" 
              onClick={initGame}
              style={{ width: '100%', marginTop: 0 }}
            >
              🎮 Main Lagi 🔄
            </button>
          </div>
        </div>
      )}

      {/* GAME OVER SCREEN OVERLAY */}
      {isGameOver && (
        <div className="quiz-overlay" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="quiz-card" style={{ padding: '30px 22px', textAlign: 'center', animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
            <div style={{ fontSize: '64px', animation: 'flanim 3s ease-in-out infinite' }}>❤️‍🩹</div>
            <h2 className="quiz-title" style={{ marginTop: '12px', fontSize: '26px', color: '#EF4444' }}>Ayo Coba Lagi!</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', margin: '8px 0 20px 0', lineHeight: 1.6 }}>
              Jangan sedih! Anak pintar harus menjauhi perbuatan yang buruk (seperti bohong, sombong, malas) agar disayang Allah. Yuk kita coba memanah lagi! 🏹🌟
            </p>

            <button 
              className="quiz-next-btn" 
              onClick={initGame}
              style={{ width: '100%', marginTop: 0, background: 'linear-gradient(135deg, #10B981, #059669)', boxShadow: '0 6px 15px rgba(16,185,129,0.3)' }}
            >
              🔄 Main Lagi
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
