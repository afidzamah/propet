import React, { useState, useEffect, useRef } from 'react';
import { useAudio } from '../hooks/useAudio';

export const WordGame = ({ onBack }) => {
  const { 
    playCorrectSound, 
    playWrongSound, 
    playPopSound, 
    playVictorySound,
    speakWord
  } = useAudio();

  const [activeCategory, setActiveCategory] = useState(null); // 'nabi' | 'tempat' | 'kata_baik'
  const [wordList, setWordList] = useState([]);
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [targetWord, setTargetWord] = useState('');
  const [clue, setClue] = useState('');
  const [balloons, setBalloons] = useState([]); // array of { id, char, color, x, y, isPopped, scale, duration, delay }
  const [spelled, setSpelled] = useState([]); // array of chars spelled so far, e.g. ['A', 'D', '', '']
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [explosions, setExplosions] = useState([]); // array of { id, x, y }

  const timerRef = useRef(null);
  const hintTimeoutRef = useRef(null);

  const CATEGORIES = {
    nabi: {
      title: "Nama-Nama Nabi",
      emoji: "🧑",
      accent: "#FFD700",
      words: [
        { word: "ADAM", clue: "Manusia pertama di bumi dan bapak dari seluruh umat manusia." },
        { word: "NUH", clue: "Nabi yang membuat perahu raksasa untuk menyelamatkan makhluk dari banjir besar." },
        { word: "MUSA", clue: "Nabi yang dianugerahi mukjizat membelah Laut Merah dengan tongkat." },
        { word: "ISA", clue: "Nabi mulia yang bisa berbicara saat bayi dan menyembuhkan orang sakit." },
        { word: "MUHAMMAD", clue: "Nabi dan Rasul penutup yang berakhlak agung serta membawa Al-Qur'an." },
        { word: "IBRAHIM", clue: "Bapak para Nabi yang diselamatkan dari api Raja Namrud yang panas." },
        { word: "SULAIMAN", clue: "Raja nabi yang dikaruniai mukjizat mengerti bahasa semut dan hewan." }
      ]
    },
    tempat: {
      title: "Tempat-Tempat Suci",
      emoji: "🕌",
      accent: "#38BDF8",
      words: [
        { word: "KABAH", clue: "Baitullah suci di Mekkah yang menjadi kiblat shalat seluruh umat Islam." },
        { word: "MEKKAH", clue: "Kota suci tempat kelahiran Rasulullah ﷺ dan lokasi Masjidil Haram." },
        { word: "MADINAH", clue: "Kota hijrah Rasulullah ﷺ tempat Masjid Nabawi berdiri tegak." },
        { word: "AQSA", clue: "Masjid di Yerusalem yang menjadi kiblat pertama umat Islam." },
        { word: "TURSINA", clue: "Bukit suci tempat Nabi Musa as. bermunajat langsung kepada Allah." }
      ]
    },
    kata_baik: {
      title: "Kata Baik & Istilah",
      emoji: "🌟",
      accent: "#34D399",
      words: [
        { word: "ISLAM", clue: "Agama kedamaian, keselamatan, dan berserah diri kepada Allah SWT." },
        { word: "IMAN", clue: "Keyakinan yang kuat di dalam hati, diucapkan lisan, dan dibuktikan amal." },
        { word: "SHALAT", clue: "Tiang agama Islam, ibadah wajib lima kali dalam sehari semalam." },
        { word: "QURAN", clue: "Kitab suci petunjuk kebenaran yang diturunkan kepada Nabi Muhammad ﷺ." },
        { word: "ZAMZAM", clue: "Mata air penuh berkah yang keluar untuk Bunda Hajar dan bayi Ismail." },
        { word: "MASJID", clue: "Tempat ibadah bersujud dan mendekatkan diri kepada Allah SWT." }
      ]
    }
  };

  const BALLOON_COLORS = [
    '#EF4444', // Red
    '#3B82F6', // Blue
    '#10B981', // Green
    '#F59E0B', // Yellow
    '#8B5CF6', // Purple
    '#EC4899', // Pink
    '#06B6D4'  // Cyan
  ];

  // Start a new game session with a category
  const selectCategory = (categoryKey) => {
    setActiveCategory(categoryKey);
    const cat = CATEGORIES[categoryKey];
    // Shuffle words inside category
    const shuffledWords = [...cat.words].sort(() => Math.random() - 0.5);
    setWordList(shuffledWords);
    setCurrentWordIdx(0);
    setupWord(shuffledWords[0]);
  };

  // Setup current word layout
  const setupWord = (wordObj) => {
    if (!wordObj) return;

    const word = wordObj.word.toUpperCase();
    setTargetWord(word);
    setClue(wordObj.clue);
    setSpelled(Array(word.length).fill(''));
    setIsGameFinished(false);
    setMoves(0);
    setTime(0);
    setExplosions([]);

    // Generate balloons
    const letters = word.split('').map((char, index) => ({
      id: index,
      char: char,
      color: BALLOON_COLORS[index % BALLOON_COLORS.length],
      scale: Math.random() * 0.15 + 0.92,
      duration: `${Math.random() * 1.5 + 3.2}s`, // Floating speed
      delay: `${Math.random() * 1.8}s` // Floating offset delay
    }));

    // Distribute balloons horizontally to prevent full overlapping
    const count = letters.length;
    const positioned = letters.map((b, idx) => {
      const x = (idx * (85 / count)) + 8 + (Math.random() * 6);
      const y = Math.random() * 20 + 35; // Position inside the floating area
      return {
        ...b,
        x: `${x}%`,
        y: `${y}%`,
        isPopped: false
      };
    });

    // Shuffle balloons positioning
    const shuffledBalloons = positioned.sort(() => Math.random() - 0.5);
    setBalloons(shuffledBalloons);
    resetHintTimer();

    // Start timer
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  };

  // Hint Timer
  const resetHintTimer = () => {
    setShowHint(false);
    if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
    hintTimeoutRef.current = setTimeout(() => {
      setShowHint(true);
    }, 7000); // 7s inactivity triggers hint
  };

  // Clean timers
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
    };
  }, []);

  // Handle balloon click
  const handleBalloonClick = (clickedBalloon) => {
    if (isGameFinished || clickedBalloon.isPopped) return;

    setMoves(prev => prev + 1);
    resetHintTimer();

    // Find next empty spot in spelled
    const nextIdx = spelled.findIndex(char => char === '');
    const expectedChar = targetWord[nextIdx];

    if (clickedBalloon.char === expectedChar) {
      // CORRECT HIT!
      playPopSound();

      // Trigger pop explosion emoji visually
      const expId = Date.now();
      setExplosions(prev => [...prev, { id: expId, x: clickedBalloon.x, y: clickedBalloon.y }]);
      setTimeout(() => {
        setExplosions(prev => prev.filter(e => e.id !== expId));
      }, 350);

      // Pop balloon
      setBalloons(prev => prev.map(b => 
        b.id === clickedBalloon.id ? { ...b, isPopped: true } : b
      ));

      // Fill in placeholder
      const newSpelled = [...spelled];
      newSpelled[nextIdx] = clickedBalloon.char;
      setSpelled(newSpelled);

      // Check win
      if (newSpelled.join('') === targetWord) {
        if (timerRef.current) clearInterval(timerRef.current);
        if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
        setIsGameFinished(true);
        playVictorySound();
        speakWord(targetWord);
      }
    } else {
      // WRONG HIT!
      playWrongSound();
      
      const balloonEl = document.getElementById(`balloon-${clickedBalloon.id}`);
      if (balloonEl) {
        balloonEl.classList.add('shake-anim');
        setTimeout(() => {
          balloonEl.classList.remove('shake-anim');
        }, 500);
      }
    }
  };

  // Next word progression
  const handleNextWord = () => {
    const nextIdx = currentWordIdx + 1;
    if (nextIdx < wordList.length) {
      setCurrentWordIdx(nextIdx);
      setupWord(wordList[nextIdx]);
    } else {
      // All words cleared in this category! Return to category select
      setActiveCategory(null);
      setIsGameFinished(false);
    }
  };

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="screen play-screen active" style={{ display: 'flex', flexDirection: 'column', minHeight: '90vh', padding: '20px' }}>
      
      {/* HEADER NAVIGATION */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
        <button 
          onClick={activeCategory ? () => {
            if (timerRef.current) clearInterval(timerRef.current);
            if (hintTimeoutRef.current) clearTimeout(hintTimeoutRef.current);
            setActiveCategory(null);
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
          ← {activeCategory ? 'Pilih Kategori' : 'Pusat Bermain'}
        </button>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '20px', fontWeight: 800, color: '#FFD700' }}>
          🔠 Susun Kata Bijak
        </div>
        <div style={{ width: '70px' }} /> {/* Spacer helper */}
      </div>

      {/* CATEGORY SELECTION MENU */}
      {!activeCategory && (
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
          <span style={{ fontSize: '64px', display: 'block', animation: 'flanim 3s ease-in-out infinite' }}>🔠</span>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '24px', color: '#FFD700', margin: 0 }}>Susun Kata Bijak</h2>
          <p style={{ fontSize: '13px', lineHeight: 1.5, color: 'rgba(255,255,255,0.7)', margin: '0 10px 5px' }}>
            Pecahkan kata-kata islami dengan meletuskan balon huruf melayang sesuai urutan ejaan yang benar!
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
            {Object.keys(CATEGORIES).map((key) => {
              const cat = CATEGORIES[key];
              return (
                <button 
                  key={key}
                  onClick={() => selectCategory(key)}
                  className="startbtn"
                  style={{ 
                    width: '100%', 
                    background: `linear-gradient(135deg, ${cat.accent}22, ${cat.accent}44)`,
                    border: `1.5px solid ${cat.accent}66`,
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
                  <span style={{ fontSize: '20px' }}>{cat.emoji}</span>
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* GAME BOARD SCREEN */}
      {activeCategory && (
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
              📝 Kata: <strong style={{ color: '#FFD700' }}>{currentWordIdx + 1} / {wordList.length}</strong>
            </span>
          </div>

          {/* EDUCATIONAL CLUE BOX */}
          <div style={{
            width: '100%',
            background: 'rgba(255, 255, 255, 0.03)',
            border: `1.5px dashed ${CATEGORIES[activeCategory]?.accent}55`,
            borderRadius: '18px',
            padding: '12px 16px',
            marginBottom: '15px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '10px', color: CATEGORIES[activeCategory]?.accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
              💡 Petunjuk Kata:
            </div>
            <div style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.85)', fontWeight: 700, lineHeight: 1.4 }}>
              {clue}
            </div>
          </div>

          {/* SKY BALLOON PLAYGROUND CONTAINER */}
          <div 
            style={{
              width: '100%',
              height: '280px',
              background: 'linear-gradient(180deg, #090D1C, #131A35)',
              border: '2px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '24px',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
              userSelect: 'none',
              marginBottom: '20px'
            }}
          >
            {/* Visual clouds in the background */}
            <div style={{ position: 'absolute', top: '15%', left: '8%', fontSize: '32px', opacity: 0.1, pointerEvents: 'none' }}>☁️</div>
            <div style={{ position: 'absolute', top: '25%', right: '12%', fontSize: '42px', opacity: 0.08, pointerEvents: 'none' }}>☁️</div>
            <div style={{ position: 'absolute', bottom: '20%', left: '30%', fontSize: '28px', opacity: 0.12, pointerEvents: 'none' }}>☁️</div>

            {/* Letter Balloons */}
            {balloons.map((b) => {
              const nextIdx = spelled.findIndex(char => char === '');
              const expectedChar = targetWord[nextIdx];
              const isHintActive = showHint && b.char === expectedChar && !b.isPopped;

              return (
                <div
                  key={b.id}
                  id={`balloon-${b.id}`}
                  className="word-balloon"
                  onClick={() => handleBalloonClick(b)}
                  style={{
                    position: 'absolute',
                    left: b.x,
                    top: b.y,
                    transform: `translate(-50%, -50%) scale(${b.scale})`,
                    cursor: 'pointer',
                    userSelect: 'none',
                    display: b.isPopped ? 'none' : 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.1s ease',
                    // Balloon specific inline style animation
                    animation: isHintActive 
                      ? 'hintPulse 1.2s infinite ease-in-out' 
                      : `balloonBob ${b.duration} infinite ease-in-out`,
                    animationDelay: isHintActive ? '0s' : b.delay,
                    width: '56px',
                    height: '66px',
                    borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
                    background: `radial-gradient(circle at 30% 30%, white 0%, transparent 15%), radial-gradient(circle, ${b.color} 30%, ${b.color}cc 70%, #000000 100%)`,
                    border: '1px solid rgba(255,255,255,0.15)',
                    boxShadow: isHintActive 
                      ? '0 0 20px #FFD700' 
                      : '0 8px 16px rgba(0,0,0,0.3)',
                    color: 'white',
                    fontSize: '24px',
                    fontWeight: 900,
                    fontFamily: "'Baloo 2', cursive",
                    textShadow: '0 2px 4px rgba(0,0,0,0.4)',
                    zIndex: isHintActive ? 10 : 2
                  }}
                >
                  {b.char}
                  {/* Balloon knot at bottom */}
                  <div style={{
                    position: 'absolute',
                    bottom: '-6px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 0,
                    height: 0,
                    borderLeft: '5px solid transparent',
                    borderRight: '5px solid transparent',
                    borderBottom: `6px solid ${b.color}`
                  }} />
                  {/* Balloon string */}
                  <div style={{
                    position: 'absolute',
                    bottom: '-26px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '1px',
                    height: '20px',
                    background: 'rgba(255,255,255,0.22)',
                    pointerEvents: 'none'
                  }} />
                </div>
              );
            })}

            {/* Visual Pop Explosions */}
            {explosions.map((exp) => (
              <div
                key={exp.id}
                style={{
                  position: 'absolute',
                  left: exp.x,
                  top: exp.y,
                  transform: 'translate(-50%, -50%)',
                  fontSize: '48px',
                  animation: 'foundPop 0.35s ease-out forwards',
                  pointerEvents: 'none',
                  zIndex: 20
                }}
              >
                💥
              </div>
            ))}
          </div>

          {/* SPELLED PLACEHOLDER TRAY */}
          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            justifyContent: 'center', 
            width: '100%', 
            flexWrap: 'wrap', 
            marginBottom: '15px' 
          }}>
            {spelled.map((char, idx) => (
              <div
                key={idx}
                style={{
                  width: '45px',
                  height: '45px',
                  background: char ? 'rgba(52, 211, 153, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                  border: char ? '2px solid #34D399' : '2px solid rgba(255,255,255,0.15)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                  fontWeight: 900,
                  fontFamily: "'Baloo 2', cursive",
                  color: char ? '#34D399' : 'transparent',
                  textShadow: char ? '0 0 10px rgba(52, 211, 153, 0.5)' : 'none',
                  transform: char ? 'scale(1.05)' : 'scale(1)',
                  transition: 'all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
              >
                {char || '?'}
              </div>
            ))}
          </div>

          {/* INSTRUCTIONS */}
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: 700, textAlign: 'center' }}>
            🎈 Tips: Ketuk balon huruf melayang sesuai urutan ejaannya!
          </div>
        </div>
      )}

      {/* VICTORY MODAL OVERLAY */}
      {isGameFinished && activeCategory && (
        <div className="quiz-overlay" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="quiz-card" style={{ padding: '30px 22px', textAlign: 'center', animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
            <div style={{ fontSize: '64px', animation: 'flanim 3s ease-in-out infinite' }}>🏆</div>
            <h2 className="quiz-title" style={{ marginTop: '12px', fontSize: '26px', color: '#FFD700' }}>Barakallah!</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', margin: '8px 0 16px 0', lineHeight: 1.5 }}>
              Hebat sekali! Kamu berhasil menyusun kata <strong style={{ color: '#34D399', fontSize: '16px' }}>{targetWord}</strong> dalam waktu <strong>{formatTime(time)}</strong> dan <strong>{moves} ketukan</strong>! 🌟
            </p>

            {/* Educational Info Card */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: `1.5px solid ${CATEGORIES[activeCategory]?.accent || '#FFD700'}55`,
              borderRadius: '16px',
              padding: '14px',
              textAlign: 'left',
              marginBottom: '20px'
            }}>
              <div style={{ fontWeight: 800, color: CATEGORIES[activeCategory]?.accent || '#FFD700', marginBottom: '6px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>📖</span>
                <span>Pelajaran Kata:</span>
              </div>
              <div style={{ fontSize: '12px', lineHeight: 1.5, opacity: 0.9, fontWeight: 700 }}>
                {clue}
              </div>
            </div>

            {/* BUTTONS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
              <button 
                className="quiz-next-btn" 
                onClick={handleNextWord}
                style={{ width: '100%', marginTop: 0 }}
              >
                {currentWordIdx + 1 < wordList.length ? '🎮 Kata Selanjutnya ➡️' : '🌌 Selesai Kategori 🔄'}
              </button>
              <button 
                className="quiz-next-btn" 
                onClick={() => {
                  setActiveCategory(null);
                  setIsGameFinished(false);
                }}
                style={{ width: '100%', marginTop: 0, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: 'white' }}
              >
                🗂️ Pilih Kategori Lain
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
