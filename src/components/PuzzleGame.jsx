import React, { useState, useEffect, useRef } from 'react';
import { useAudio } from '../hooks/useAudio';

// Import real image assets for mosques
import haramImg from '../assets/images/masjidil_haram.png';
import nabawiImg from '../assets/images/masjid_nabawi.png';
import aqsaImg from '../assets/images/masjid_al_aqsa.png';
import hagiaImg from '../assets/images/hagia_sophia.png';
import tajImg from '../assets/images/taj_mahal.png';
import blueImg from '../assets/images/blue_mosque.png';
import djenneImg from '../assets/images/masjid_djenne.png';
import hassanImg from '../assets/images/masjid_hassan_ii.png';

export const PuzzleGame = ({ onBack }) => {
  const { 
    playCorrectSound, 
    playWrongSound, 
    playCardFlipSound, 
    playVictorySound 
  } = useAudio();

  const [selectedScene, setSelectedScene] = useState(null);
  const [tiles, setTiles] = useState([]);
  const [selectedTileIdx, setSelectedTileIdx] = useState(null); // index of first clicked tile
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);

  const timerRef = useRef(null);

  const SCENES = {
    haram: {
      title: "Masjidil Haram",
      location: "Makkah, Arab Saudi",
      desc: "Kiblat utama seluruh umat Islam di dunia yang menampung Ka'bah suci, dengan kapasitas hingga 4 juta jemaah.",
      emoji: "🕋",
      img: haramImg,
      accent: "#FFD700"
    },
    nabawi: {
      title: "Masjid Nabawi",
      location: "Madinah, Arab Saudi",
      desc: "Masjid mulia yang didirikan langsung oleh Rasulullah ﷺ, terkenal dengan Kubah Hijau ikoniknya sejak abad ke-13.",
      emoji: "🕌",
      img: nabawiImg,
      accent: "#34D399"
    },
    aqsa: {
      title: "Masjid Al-Aqsa",
      location: "Yerusalem, Palestina",
      desc: "Kiblat pertama dalam sejarah Islam, mencakup Kubah Emas (Dome of the Rock) tempat titik awal peristiwa Mi'raj Nabi ﷺ.",
      emoji: "🕌",
      img: aqsaImg,
      accent: "#FBBF24"
    },
    hagia: {
      title: "Hagia Sophia",
      location: "Istanbul, Turki",
      desc: "Situs bersejarah yang luar biasa: bermula dari katedral Byzantium, beralih fungsi menjadi masjid agung, sempat menjadi museum, dan kini aktif kembali menjadi masjid.",
      emoji: "🕌",
      img: hagiaImg,
      accent: "#60A5FA"
    },
    tajmahal: {
      title: "Taj Mahal",
      location: "Agra, India",
      desc: "Mausoleum marmer putih megah peninggalan era Mughal abad ke-17 yang terdaftar sebagai situs warisan dunia UNESCO.",
      emoji: "🕌",
      img: tajImg,
      accent: "#F472B6"
    },
    blue: {
      title: "Blue Mosque",
      location: "Istanbul, Turki",
      desc: "Juga dikenal sebagai Masjid Sultan Ahmed, dihiasi dinding interior keramik biru nan indah dan merupakan satu-satunya masjid bersejarah dengan 6 menara di Istanbul.",
      emoji: "🕌",
      img: blueImg,
      accent: "#38BDF8"
    },
    djenne: {
      title: "Masjid Agung Djenné",
      location: "Djenné, Mali",
      desc: "Bangunan berarsitektur lumpur/tanah liat (adobe) terbesar di dunia, yang dirawat dan diplester ulang setiap tahun secara gotong royong oleh warga lokal.",
      emoji: "🧱",
      img: djenneImg,
      accent: "#F59E0B"
    },
    hassan2: {
      title: "Masjid Hassan II",
      location: "Casablanca, Maroko",
      desc: "Masjid terapung megah di tepi laut Atlantik dengan menara tertinggi di dunia (210 meter) yang memancarkan laser pemandu ke arah kota suci Makkah setiap malam.",
      emoji: "🕌",
      img: hassanImg,
      accent: "#2DD4BF"
    }
  };

  // Render Full 300x300 Scene (for preview reference)
  const renderFullScene = (sceneId) => {
    const scene = SCENES[sceneId];
    if (!scene) return null;

    return (
      <div 
        className="scene-full-wrapper" 
        style={{
          width: '300px',
          height: '300px',
          backgroundImage: `url(${scene.img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          borderRadius: '18px',
          overflow: 'hidden',
          boxShadow: `0 8px 32px rgba(0, 0, 0, 0.4)`
        }}
      />
    );
  };

  // Start new puzzle game
  const startNewGame = (sceneId) => {
    setSelectedScene(sceneId);
    setSelectedTileIdx(null);
    setMoves(0);
    setTime(0);
    setIsGameFinished(false);

    // Initial correct positions [0..8]
    const initialTiles = Array.from({ length: 9 }, (_, idx) => ({ id: idx, correctPos: idx }));

    // Shuffle tiles. Keep shuffling until it's actually mixed up
    let shuffled;
    do {
      shuffled = [...initialTiles].sort(() => Math.random() - 0.5);
    } while (shuffled.every((tile, idx) => tile.correctPos === idx));

    setTiles(shuffled);

    // Start timer
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  // Clean up timer
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Handle tile click
  const handleTileClick = (index) => {
    if (isGameFinished) return;

    // Flip/click audio feedback
    playCardFlipSound();

    if (selectedTileIdx === null) {
      // First tile clicked
      setSelectedTileIdx(index);
    } else {
      // Second tile clicked -> SWAP them!
      if (selectedTileIdx !== index) {
        const updated = [...tiles];
        const temp = updated[selectedTileIdx];
        updated[selectedTileIdx] = updated[index];
        updated[index] = temp;
        
        setTiles(updated);
        setMoves((prev) => prev + 1);

        // Check if finished
        const isSolved = updated.every((tile, idx) => tile.correctPos === idx);
        if (isSolved) {
          if (timerRef.current) clearInterval(timerRef.current);
          setIsGameFinished(true);
          playVictorySound();
        } else {
          // Play correct/wrong sub-sound for matches? Better to play normal correct sound upon victory
        }
      }
      setSelectedTileIdx(null);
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
          onClick={selectedScene ? () => {
            if (timerRef.current) clearInterval(timerRef.current);
            setSelectedScene(null);
            setIsGameFinished(false);
            setTiles([]);
            setSelectedTileIdx(null);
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
          ← {selectedScene ? 'Menu Gambar' : 'Pusat Bermain'}
        </button>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '20px', fontWeight: 800, color: '#FFD700' }}>
          🧩 Puzzle Gambar Kisah
        </div>
        <div style={{ width: '70px' }} /> {/* Spacing helper */}
      </div>

      {/* SELECTION MENU (SCENES) */}
      {!selectedScene && (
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
          <span style={{ fontSize: '64px', display: 'block', animation: 'flanim 3.5s ease-in-out infinite' }}>🧩</span>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '24px', color: '#FFD700', margin: 0 }}>Pilih Gambar Puzzle</h2>
          <p style={{ fontSize: '13px', lineHeight: 1.5, color: 'rgba(255,255,255,0.7)', margin: '0 10px 5px' }}>
            Susun ubin-ubin gambar lokasi & masjid paling bersejarah dan indah di dunia Islam!
          </p>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(2, 1fr)', 
            gap: '12px', 
            width: '100%',
            maxHeight: '340px',
            overflowY: 'auto',
            paddingRight: '4px',
            marginBottom: '10px'
          }}>
            {Object.keys(SCENES).map((key, idx) => {
              const scene = SCENES[key];
              return (
                <div 
                  key={key}
                  onClick={() => startNewGame(key)}
                  className="puzzle-scene-card"
                  style={{ 
                    cursor: 'pointer',
                    borderRadius: '16px',
                    background: 'rgba(255,255,255,0.04)',
                    border: `1.5px solid ${scene.accent}44`,
                    overflow: 'hidden',
                    transition: 'all 0.25s ease',
                    textAlign: 'left',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.15)'
                  }}
                >
                  {/* Mystery Thumbnail with a question mark */}
                  <div style={{
                    width: '100%',
                    height: '80px',
                    background: `linear-gradient(135deg, ${scene.accent}15, ${scene.accent}33)`,
                    borderBottom: `1.5px solid ${scene.accent}33`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <span style={{ 
                      fontSize: '32px', 
                      filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.2))',
                      animation: 'flanim 3s ease-in-out infinite'
                    }}>
                      ❓
                    </span>
                  </div>
                  
                  {/* Card Content */}
                  <div style={{ padding: '8px 10px' }}>
                    <div style={{ 
                      fontSize: '12px', 
                      fontWeight: 800, 
                      color: 'white', 
                      lineHeight: '1.2',
                      marginBottom: '2px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <span>🧩</span>
                      <span>Gambar Rahasia {idx + 1}</span>
                    </div>
                    <div style={{ 
                      fontSize: '9.5px', 
                      color: 'rgba(255,255,255,0.5)', 
                      fontWeight: 700
                    }}>
                      🔒 Lokasi: Rahasia
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PUZZLE PLAYING INTERFACE */}
      {selectedScene && (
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
            marginBottom: '20px',
            fontSize: '14px',
            fontWeight: 700
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              ⏱️ Waktu: <strong style={{ color: '#38BDF8' }}>{formatTime(time)}</strong>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              🔄 Langkah: <strong style={{ color: '#FF8C42' }}>{moves}</strong>
            </span>
          </div>

          {/* PUZZLE BOARD & PREVIEW WRAPPER */}
          <div className="puzzle-board-layout" style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            width: '100%',
            flexWrap: 'wrap',
            marginBottom: '20px'
          }}>
            {/* Left/Main: Interactive Board */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div 
                className="puzzle-grid"
                style={{
                  width: '300px',
                  height: '300px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gridTemplateRows: 'repeat(3, 1fr)',
                  gap: '2px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '2px solid rgba(255,255,255,0.15)',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                  position: 'relative'
                }}
              >
                {tiles.map((tile, idx) => {
                  const isSelected = selectedTileIdx === idx;
                  const correctCol = tile.correctPos % 3;
                  const correctRow = Math.floor(tile.correctPos / 3);
                  const xOffset = -correctCol * 100;
                  const yOffset = -correctRow * 100;

                  return (
                    <div 
                      key={tile.id}
                      className={`puzzle-tile ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleTileClick(idx)}
                      style={{
                        width: '100px',
                        height: '100px',
                        overflow: 'hidden',
                        position: 'relative',
                        cursor: 'pointer',
                        boxSizing: 'border-box',
                        border: '1px solid rgba(255,255,255,0.12)',
                        transition: 'border-color 0.2s, box-shadow 0.2s'
                      }}
                    >
                      <div 
                        className="scene-full-render"
                        style={{
                          width: '300px',
                          height: '300px',
                          position: 'absolute',
                          transform: `translate(${xOffset}px, ${yOffset}px)`,
                          pointerEvents: 'none', // Prevent clicking inner elements
                          backgroundImage: `url(${SCENES[selectedScene]?.img})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right/Side: Reference Preview Card */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '10px',
              padding: '12px 18px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '20px',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ 
                fontFamily: "'Baloo 2', cursive", 
                fontSize: '11px', 
                fontWeight: 800, 
                color: '#FFD700', 
                textTransform: 'uppercase', 
                letterSpacing: '1px' 
              }}>
                Target Gambar 🖼️
              </div>
              
              <div style={{
                width: '120px',
                height: '120px',
                borderRadius: '12px',
                border: '2px solid rgba(255,255,255,0.15)',
                boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                overflow: 'hidden',
                position: 'relative'
              }}>
                <div style={{
                  transform: 'scale(0.4)',
                  transformOrigin: 'top left',
                  width: '300px',
                  height: '300px'
                }}>
                  <div style={{
                    width: '300px',
                    height: '300px',
                    backgroundImage: `url(${SCENES[selectedScene]?.img})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }} />
                </div>
              </div>
            </div>
          </div>

          {/* GAME CONTROLS */}
          <button 
            onClick={() => startNewGame(selectedScene)}
            style={{
              fontFamily: "'Baloo 2', cursive",
              fontSize: '13px',
              padding: '8px 20px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50px',
              color: '#FFD700',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            🔄 Acak Ulang Gambar
          </button>
        </div>
      )}

      {/* VICTORY OVERLAY MODAL */}
      {isGameFinished && selectedScene && (
        <div className="quiz-overlay" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="quiz-card" style={{ padding: '30px 22px', textAlign: 'center', animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
            <div style={{ fontSize: '64px', animation: 'flanim 3s ease-in-out infinite' }}>🏆</div>
            <h2 className="quiz-title" style={{ marginTop: '12px', fontSize: '26px', color: '#FFD700' }}>Barakallah!</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', margin: '8px 0 16px 0', lineHeight: 1.5 }}>
              Keren sekali! Kamu berhasil menyelesaikan puzzle <strong>{SCENES[selectedScene]?.title || ''}</strong> dalam waktu <strong>{formatTime(time)}</strong> dan <strong>{moves} langkah</strong>! 🌟
            </p>

            {/* Educational Info Box */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: `1.5px solid ${SCENES[selectedScene]?.accent || '#FFD700'}55`,
              borderRadius: '16px',
              padding: '12px 16px',
              textAlign: 'left',
              marginBottom: '20px',
              fontSize: '12px',
              lineHeight: 1.5,
              color: 'rgba(255, 255, 255, 0.95)'
            }}>
              <div style={{ fontWeight: 800, color: SCENES[selectedScene]?.accent || '#FFD700', marginBottom: '4px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>{SCENES[selectedScene]?.emoji}</span>
                <span>{SCENES[selectedScene]?.title}</span>
              </div>
              <div style={{ fontSize: '10.5px', color: 'rgba(255,255,255,0.5)', fontWeight: 700, marginBottom: '6px' }}>
                📍 {SCENES[selectedScene]?.location}
              </div>
              <p style={{ margin: 0, opacity: 0.85 }}>{SCENES[selectedScene]?.desc}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
              <button 
                className="quiz-next-btn" 
                onClick={() => startNewGame(selectedScene)}
                style={{ width: '100%', marginTop: 0 }}
              >
                🎮 Main Lagi 🔄
              </button>
              <button 
                className="quiz-next-btn" 
                onClick={() => {
                  setSelectedScene(null);
                  setIsGameFinished(false);
                  setTiles([]);
                  setSelectedTileIdx(null);
                }}
                style={{ width: '100%', marginTop: 0, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: 'white' }}
              >
                🖼️ Pilih Gambar Lain
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
