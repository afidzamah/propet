import React, { useState, useEffect, useRef } from 'react';
import { useAudio } from '../hooks/useAudio';

export const FinderGame = ({ onBack }) => {
  const { 
    playCorrectSound, 
    playWrongSound, 
    playPopSound, 
    playVictorySound 
  } = useAudio();

  const [activeTheme, setActiveTheme] = useState(null); // 'makkah' | 'nuh' | 'sulaiman'
  const [items, setItems] = useState([]); // array of { id, char, isTarget, name, x, y, isFound, scale, rotation }
  const [targets, setTargets] = useState([]); // array of target item definitions to display in tray
  const [foundCount, setFoundCount] = useState(0);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const timerRef = useRef(null);
  const hintTimeoutRef = useRef(null);

  // Background stars coordinates for the canvas
  const [bgStars, setBgStars] = useState([]);

  const THEMES = {
    makkah: {
      title: "Gurun Makkah",
      description: "Cari benda mulia di padang pasir Makkah yang tenang.",
      emoji: "🐪",
      bg: "linear-gradient(135deg, #1A0D00, #3A1F00, #5C3200)",
      accent: "#FFD700",
      targets: [
        { char: "🕋", name: "Ka'bah", desc: "Baitullah suci yang dibangun oleh Nabi Ibrahim as. dan Nabi Ismail as." },
        { char: "🐪", name: "Unta", desc: "Unta betina istimewa, mukjizat Nabi Shalih as. yang keluar dari batu." },
        { char: "🏺", name: "Air Zamzam", desc: "Air penuh berkah yang memancar untuk Ibu Hajar dan bayi Nabi Ismail as." }
      ],
      distractors: ["🍎", "⚽", "🧸", "🐱", "🚀", "🍕", "🚗", "🔑", "🎩", "🕶️", "🌙", "🌴"]
    },
    nuh: {
      title: "Bahtera Nabi Nuh",
      description: "Cari hewan dan tanda keselamatan di atas samudera biru.",
      emoji: "🚢",
      bg: "linear-gradient(135deg, #051329, #0F2547, #1E3E62)",
      accent: "#38BDF8",
      targets: [
        { char: "🚢", name: "Bahtera", desc: "Kapal raksasa penyelamat pengikut Nabi Nuh as. dan pasangan hewan." },
        { char: "🐑", name: "Domba", desc: "Hewan ternak berbulu tebal yang ikut diselamatkan di dalam kapal." },
        { char: "🕊️", name: "Merpati", desc: "Burung pembawa daun zaitun penanda surutnya air banjir besar." }
      ],
      distractors: ["🍕", "⚽", "🧸", "🐱", "🚀", "🍎", "👑", "🔑", "🎩", "🌟", "🐟", "🌴"]
    },
    sulaiman: {
      title: "Taman Nabi Sulaiman",
      description: "Cari lambang kerajaan dan serangga pintar di taman hijau.",
      emoji: "👑",
      bg: "linear-gradient(135deg, #022C22, #064E3B, #0D9488)",
      accent: "#34D399",
      targets: [
        { char: "👑", name: "Mahkota", desc: "Lambang kepemimpinan raja mulia dan adil Nabi Sulaiman as." },
        { char: "🐜", name: "Semut", desc: "Semut kecil pintar penasihat kaumnya yang kisahnya tertulis di Al-Qur'an." },
        { char: "💍", name: "Cincin", desc: "Cincin stempel kenabian Nabi Sulaiman as. sebagai penguasa jin & hewan." }
      ],
      distractors: ["🍎", "🚗", "⚽", "🧸", "🐱", "🚀", "🍕", "🏺", "🐑", "🕊️", "🐪", "⭐"]
    }
  };

  // Reset hint timer
  const resetHintTimer = () => {
    setShowHint(false);
    if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
    hintTimeoutRef.current = setTimeout(() => {
      setShowHint(true);
    }, 7000); // 7 seconds of inactivity triggers hint
  };

  // Start new game
  const startNewGame = (themeKey) => {
    const theme = THEMES[themeKey];
    setActiveTheme(themeKey);
    setFoundCount(0);
    setMoves(0);
    setTime(0);
    setIsGameFinished(false);
    setShowHint(false);
    
    // Generate background stars
    const stars = Array.from({ length: 25 }, (_, idx) => ({
      id: idx,
      x: `${Math.random() * 92 + 4}%`,
      y: `${Math.random() * 90 + 5}%`,
      size: `${Math.random() * 3 + 1}px`,
      delay: `${Math.random() * 4}s`
    }));
    setBgStars(stars);

    // Setup targets
    const targetList = theme.targets.map(t => ({ ...t, isFound: false }));
    setTargets(targetList);

    // Create item pool: targets + random distractors
    const pool = [
      ...theme.targets.map(t => ({ char: t.char, name: t.name, isTarget: true })),
      ...theme.distractors.slice(0, 12).map(d => ({ char: d, name: "", isTarget: false }))
    ];

    // Shuffle pool
    const shuffledPool = pool.sort(() => Math.random() - 0.5);

    // Position items in a non-overlapping grid (5 columns x 3 rows)
    const cols = 5;
    const rows = 3;
    const positioned = shuffledPool.map((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      
      // Calculate position inside grid cell with slight jitter
      const x = (col * (100 / cols)) + (Math.random() * 8 + 6);
      const y = (row * (100 / rows)) + (Math.random() * 12 + 10);

      return {
        id: idx,
        char: item.char,
        name: item.name,
        isTarget: item.isTarget,
        x: `${x}%`,
        y: `${y}%`,
        isFound: false,
        scale: Math.random() * 0.2 + 0.9,
        rotation: Math.random() * 40 - 20 // -20deg to 20deg
      };
    });

    setItems(positioned);
    resetHintTimer();

    // Start timer
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  };

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
    };
  }, []);

  // Handle item click
  const handleItemClick = (clickedItem) => {
    if (isGameFinished) return;
    if (clickedItem.isFound) return;

    setMoves(prev => prev + 1);
    resetHintTimer();

    if (clickedItem.isTarget) {
      // Found correct target!
      playPopSound();

      // Mark item as found
      setItems(prev => prev.map(item => 
        item.id === clickedItem.id ? { ...item, isFound: true } : item
      ));

      // Mark in target tray
      setTargets(prev => prev.map(t => 
        t.char === clickedItem.char ? { ...t, isFound: true } : t
      ));

      const newFoundCount = foundCount + 1;
      setFoundCount(newFoundCount);

      // Check win condition
      if (newFoundCount === THEMES[activeTheme].targets.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
        setIsGameFinished(true);
        playVictorySound();
      }
    } else {
      // Tap wrong item (distractor)
      playWrongSound();
      
      // Temporary shake effect on the wrong item
      const itemEl = document.getElementById(`finder-item-${clickedItem.id}`);
      if (itemEl) {
        itemEl.classList.add('shake-anim');
        setTimeout(() => {
          itemEl.classList.remove('shake-anim');
        }, 500);
      }
    }
  };

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="screen play-screen active" style={{ display: 'flex', flexDirection: 'column', minHeight: '90vh', padding: '20px' }}>
      
      {/* HEADER BAR */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
        <button 
          onClick={activeTheme ? () => {
            if (timerRef.current) clearInterval(timerRef.current);
            if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
            setActiveTheme(null);
            setIsGameFinished(false);
          } : onBack}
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
          ← {activeTheme ? 'Menu Tantangan' : 'Pusat Bermain'}
        </button>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '20px', fontWeight: 800, color: '#FFD700' }}>
          🔍 Cari Benda Baik
        </div>
        <div style={{ width: '70px' }} /> {/* Spacing helper */}
      </div>

      {/* THEME SELECTOR MENU */}
      {!activeTheme && (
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
          <span style={{ fontSize: '64px', display: 'block', animation: 'flanim 3s ease-in-out infinite' }}>🔍</span>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '24px', color: '#FFD700', margin: 0 }}>Cari Benda Baik</h2>
          <p style={{ fontSize: '13px', lineHeight: 1.5, color: 'rgba(255,255,255,0.7)', margin: '0 10px 5px' }}>
            Temukan barang-barang baik tersembunyi di langit malam rasi bintang sejarah Islam!
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
            {Object.keys(THEMES).map((key) => {
              const theme = THEMES[key];
              return (
                <button 
                  key={key}
                  onClick={() => startNewGame(key)}
                  className="startbtn"
                  style={{ 
                    width: '100%', 
                    background: `linear-gradient(135deg, ${theme.accent}22, ${theme.accent}44)`,
                    border: `1.5px solid ${theme.accent}66`,
                    color: 'white',
                    fontWeight: 800,
                    fontSize: '14.5px',
                    padding: '12px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px'
                  }}
                >
                  <span style={{ fontSize: '20px' }}>{theme.emoji}</span>
                  {theme.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* GAME BOARD INTERFACE */}
      {activeTheme && (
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
              ⏱️ Waktu: <strong style={{ color: '#38BDF8' }}>{formatTime(time)}</strong>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              🎯 Temukan: <strong style={{ color: '#FFD700' }}>{foundCount} / {targets.length}</strong>
            </span>
          </div>

          {/* TARGET TRADING TRAY */}
          <div style={{
            width: '100%',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '18px',
            padding: '10px 16px',
            marginBottom: '15px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
              Benda yang harus dicari:
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
              {targets.map((t, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    opacity: t.isFound ? 0.4 : 1,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ 
                    fontSize: '28px', 
                    width: '45px', 
                    height: '45px', 
                    background: t.isFound ? 'rgba(0,255,0,0.1)' : 'rgba(255,255,255,0.05)',
                    border: t.isFound ? '1.5px solid #22C55E' : '1.5px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                  }}>
                    {t.char}
                    {t.isFound && (
                      <span style={{ 
                        position: 'absolute', 
                        bottom: '-2px', 
                        right: '-2px', 
                        fontSize: '12px', 
                        background: '#22C55E', 
                        borderRadius: '50%', 
                        width: '16px', 
                        height: '16px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center' 
                      }}>
                        ✓
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '10px', fontWeight: 700, color: 'white', marginTop: '4px' }}>
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* MAIN SKY CANVAS */}
          <div 
            style={{
              width: '100%',
              height: '350px',
              background: THEMES[activeTheme]?.bg || '#0F172A',
              border: '2px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '24px',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
              userSelect: 'none'
            }}
          >
            {/* Background twinkling stars */}
            {bgStars.map(star => (
              <div
                key={star.id}
                style={{
                  position: 'absolute',
                  left: star.x,
                  top: star.y,
                  width: star.size,
                  height: star.size,
                  background: 'white',
                  borderRadius: '50%',
                  opacity: 0.8,
                  animation: `starGlow 3s infinite ease-in-out`,
                  animationDelay: star.delay
                }}
              />
            ))}

            {/* Interactive items */}
            {items.map((item) => {
              const targetDefinition = targets.find(t => t.char === item.char);
              const isFound = item.isFound;
              const isTargetHint = showHint && item.isTarget && !isFound;

              return (
                <div
                  key={item.id}
                  id={`finder-item-${item.id}`}
                  onClick={() => handleItemClick(item)}
                  style={{
                    position: 'absolute',
                    left: item.x,
                    top: item.y,
                    transform: `translate(-50%, -50%) scale(${isFound ? 2.0 : item.scale}) rotate(${item.rotation}deg)`,
                    fontSize: '28px',
                    cursor: 'pointer',
                    userSelect: 'none',
                    transition: isFound ? 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' : 'transform 0.1s ease',
                    opacity: isFound ? 0 : 1,
                    pointerEvents: isFound ? 'none' : 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    padding: '8px',
                    // Apply glowing hint pulse if the child is stuck
                    animation: isTargetHint ? 'hintPulse 1.2s infinite ease-in-out' : 'none',
                    boxShadow: isTargetHint ? '0 0 15px #FFD700' : 'none',
                    background: isTargetHint ? 'rgba(255,215,0,0.15)' : 'transparent'
                  }}
                  className={isFound ? 'found-item-pop' : ''}
                >
                  {item.char}
                </div>
              );
            })}
          </div>

          {/* INSTRUCTION TIPS */}
          <div style={{ 
            fontSize: '11.5px', 
            color: 'rgba(255,255,255,0.5)', 
            fontWeight: 700, 
            textAlign: 'center',
            marginTop: '12px'
          }}>
            💡 Tips: Ketuk rasi bintang yang cocok dengan tray di atas!
          </div>
        </div>
      )}

      {/* VICTORY OVERLAY MODAL */}
      {isGameFinished && activeTheme && (
        <div className="quiz-overlay" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="quiz-card" style={{ padding: '30px 22px', textAlign: 'center', animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
            <div style={{ fontSize: '64px', animation: 'flanim 3s ease-in-out infinite' }}>🏆</div>
            <h2 className="quiz-title" style={{ marginTop: '12px', fontSize: '26px', color: '#FFD700' }}>Subhanallah!</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', margin: '8px 0 16px 0', lineHeight: 1.5 }}>
              Hebat sekali! Kamu berhasil menemukan semua benda baik dalam waktu <strong>{formatTime(time)}</strong> dan <strong>{moves} ketukan</strong>! 🌟
            </p>

            {/* Educational Info Box */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: `1.5px solid ${THEMES[activeTheme]?.accent || '#FFD700'}55`,
              borderRadius: '16px',
              padding: '12px 14px',
              textAlign: 'left',
              marginBottom: '20px',
              maxHeight: '180px',
              overflowY: 'auto'
            }}>
              <div style={{ fontWeight: 800, color: THEMES[activeTheme]?.accent || '#FFD700', marginBottom: '8px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>📖</span>
                <span>Pelajaran Benda Baik:</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {THEMES[activeTheme].targets.map((t, idx) => (
                  <div key={idx} style={{ fontSize: '11.5px', lineHeight: 1.4 }}>
                    <strong style={{ color: '#FBBF24' }}>{t.char} {t.name}:</strong> <span style={{ opacity: 0.85 }}>{t.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
              <button 
                className="quiz-next-btn" 
                onClick={() => startNewGame(activeTheme)}
                style={{ width: '100%', marginTop: 0 }}
              >
                🎮 Main Lagi 🔄
              </button>
              <button 
                className="quiz-next-btn" 
                onClick={() => {
                  setActiveTheme(null);
                  setIsGameFinished(false);
                }}
                style={{ width: '100%', marginTop: 0, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: 'white' }}
              >
                🌌 Pilih Kategori Lain
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
