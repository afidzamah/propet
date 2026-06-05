import React, { useState } from 'react';
import { useAudio } from '../hooks/useAudio';

export const MapGame = ({ onBack }) => {
  const { 
    playCorrectSound, 
    playWrongSound, 
    playPopSound, 
    playVictorySound,
    speakWord
  } = useAudio();

  const STOPS = [
    {
      id: 0,
      name: "Mekkah",
      label: "Mekkah 🕌",
      x: 12,
      y: 72,
      question: "Sebelum Rasulullah ﷺ hijrah keluar di malam hari, siapa sahabat pemberani yang bersedia tidur di ranjang beliau untuk mengelabui kafir Quraisy?",
      options: [
        { text: "Ali bin Abi Thalib ra.", isCorrect: true },
        { text: "Umar bin Khattab ra.", isCorrect: false }
      ],
      desc: "Atas izin Allah, pemuda pemberani Ali bin Abi Thalib ra. bersedia tidur menyelimuti dirinya di ranjang Rasulullah agar kaum kafir Quraisy mengira Rasulullah masih berada di rumah.",
      hint: "Petunjuk: Beliau adalah sepupu muda Rasulullah yang kelak menjadi khalifah keempat."
    },
    {
      id: 1,
      name: "Gua Tsur",
      label: "Gua Tsur ⛰️",
      x: 32,
      y: 42,
      question: "Rasulullah ﷺ dan Abu Bakar bersembunyi di Gua Tsur. Hewan apa yang menutupi pintu gua dengan sarangnya agar musuh tidak tahu beliau di dalam?",
      options: [
        { text: "Ular & Kalajengking", isCorrect: false },
        { text: "Laba-laba & Burung Merpati", isCorrect: true }
      ],
      desc: "Allah memerintahkan laba-laba membuat sarang tenunan yang tebal dan burung merpati membuat sarang bertelur tepat di mulut Gua Tsur, membuat kaum Quraisy yakin tidak ada orang yang masuk.",
      hint: "Petunjuk: Hewan berkaki delapan yang merajut sarang tipis namun kuat."
    },
    {
      id: 2,
      name: "Kemah Ummu Ma'bad",
      label: "Kemah ⛺",
      x: 52,
      y: 68,
      question: "Di tengah gurun, rombongan hijrah singgah di kemah Ummu Ma'bad. Mukjizat apa yang diperlihatkan Allah melalui tangan Rasulullah ﷺ?",
      options: [
        { text: "Memerah susu domba kurus kering hingga melimpah", isCorrect: true },
        { text: "Mengeluarkan air bersih dari sela-sela jari tangan", isCorrect: false }
      ],
      desc: "Rasulullah ﷺ mengusap domba kurus kering milik Ummu Ma'bad sambil membaca basmalah dan berdoa. Seketika domba tersebut menghasilkan susu penuh berkah hingga meminumkan seluruh rombongan.",
      hint: "Petunjuk: Domba kurus kering itu tiba-tiba menghasilkan minuman bergizi yang melimpah."
    },
    {
      id: 3,
      name: "Masjid Quba",
      label: "Masjid Quba 🕌",
      x: 70,
      y: 38,
      question: "Masjid Quba adalah masjid pertama dalam sejarah Islam yang dibangun saat hijrah. Siapa yang meletakkan batu pertamanya?",
      options: [
        { text: "Abu Jahal", isCorrect: false },
        { text: "Rasulullah ﷺ", isCorrect: true }
      ],
      desc: "Rasulullah ﷺ meletakkan batu pertama pembangunan Masjid Quba. Beliau ikut bergotong royong mengangkat batu bersama para sahabat. Shalat di Masjid Quba pahalanya setara ibadah Umrah!",
      hint: "Petunjuk: Tentu saja sosok pemimpin mulia pembawa risalah Islam."
    },
    {
      id: 4,
      name: "Madinah",
      label: "Madinah 🌟",
      x: 88,
      y: 62,
      question: "Alhamdulillah rombongan sampai di Madinah. Nasyid indah apa yang dikumandangkan kaum Anshar untuk menyambut kedatangan Rasulullah ﷺ?",
      options: [
        { text: "Thola'al Badru 'Alaina", isCorrect: true },
        { text: "Sholawat Badar", isCorrect: false }
      ],
      desc: "Kaum Anshar (penduduk Madinah) menyambut Rasulullah ﷺ dengan suka cita yang meluap-luap, menabuh rebana dan menyanyikan: 'Telah terbit bulan purnama bagi kami, dari bukit Tsaniyyatul Wada'...' ",
      hint: "Petunjuk: Judulnya berarti 'Telah Terbit Bulan Purnama bagi Kami'."
    }
  ];

  const [currentStopIdx, setCurrentStopIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showCard, setShowCard] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [moves, setMoves] = useState(0);

  const handleAnswer = (option, optIdx) => {
    if (showCard) return;

    setMoves(prev => prev + 1);

    if (option.isCorrect) {
      playCorrectSound();
      setSelectedOption(optIdx);
      setShowCard(true);
      setShowHint(false);
    } else {
      playWrongSound();
      setShowHint(true);
      // Shake animation
      const optionEl = document.getElementById(`option-${optIdx}`);
      if (optionEl) {
        optionEl.classList.add('shake-anim');
        setTimeout(() => optionEl.classList.remove('shake-anim'), 500);
      }
    }
  };

  const handleNextStep = () => {
    setShowCard(false);
    setSelectedOption(null);

    const nextStop = currentStopIdx + 1;
    if (nextStop < STOPS.length) {
      playPopSound();
      setCurrentStopIdx(nextStop);
    } else {
      setIsGameFinished(true);
      playVictorySound();
      speakWord("Hijrah Rasulullah");
    }
  };

  const restartGame = () => {
    setCurrentStopIdx(0);
    setSelectedOption(null);
    setShowCard(false);
    setShowHint(false);
    setIsGameFinished(false);
    setMoves(0);
  };

  const activeStop = STOPS[currentStopIdx];

  return (
    <div className="screen play-screen active" style={{ display: 'flex', flexDirection: 'column', minHeight: '90vh', padding: '20px' }}>
      
      {/* HEADER BAR */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
        <button 
          onClick={onBack}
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
          ← Pusat Bermain
        </button>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '20px', fontWeight: 800, color: '#FFD700' }}>
          🗺️ Jalur Hijrah Rasulullah
        </div>
        <div style={{ width: '70px' }} />
      </div>

      {/* GAME INSTRUCTIONS */}
      <div style={{
        width: '100%',
        maxWidth: '480px',
        margin: '0 auto 15px',
        textAlign: 'center',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '16px',
        padding: '8px 12px',
        fontSize: '12px',
        color: 'rgba(255,255,255,0.85)',
        fontWeight: 700
      }}>
        Bimbing unta `🐪` berjalan dari Mekkah ke Madinah dengan menjawab kuis peristiwa sejarah Islam! 🏜️⭐
      </div>

      {/* MAIN GAME AREA */}
      {!isGameFinished && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '480px', margin: '0 auto' }}>
          
          {/* ADVENTURE MAP CANVAS */}
          <div style={{
            position: 'relative',
            width: '100%',
            height: '200px',
            background: 'linear-gradient(135deg, #090D1C, #181E3D)',
            border: '2px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            marginBottom: '20px'
          }}>
            {/* Twinkling stars or clouds */}
            <div style={{ position: 'absolute', top: '10%', left: '20%', fontSize: '18px', opacity: 0.15 }}>⭐</div>
            <div style={{ position: 'absolute', top: '25%', right: '30%', fontSize: '14px', opacity: 0.1 }}>⭐</div>
            <div style={{ position: 'absolute', bottom: '15%', left: '45%', fontSize: '16px', opacity: 0.1 }}>⭐</div>

            {/* Dotted path connecting stops */}
            <svg style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
              <path 
                d="M 12 72 Q 22 55, 32 42 T 52 68 T 70 38 T 88 62" 
                fill="none" 
                stroke="rgba(255, 215, 0, 0.22)" 
                strokeWidth="3.5" 
                strokeDasharray="6,6"
              />
            </svg>

            {/* Glowing Perhentian Stops */}
            {STOPS.map((s, idx) => {
              const isVisited = idx <= currentStopIdx;
              const isActive = idx === currentStopIdx;
              return (
                <div
                  key={s.id}
                  style={{
                    position: 'absolute',
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    pointerEvents: 'none'
                  }}
                >
                  {/* Glowing Node Dot */}
                  <div 
                    className={`map-node ${isActive ? 'active' : ''}`}
                    style={{
                      width: isActive ? '18px' : '14px',
                      height: isActive ? '18px' : '14px',
                      borderRadius: '50%',
                      background: isActive ? '#FFD700' : isVisited ? '#10B981' : '#475569',
                      border: '2px solid white',
                      boxShadow: isActive 
                        ? '0 0 15px #FFD700, 0 0 5px #FFD700' 
                        : isVisited 
                        ? '0 0 10px rgba(16,185,129,0.5)'
                        : 'none',
                      transition: 'all 0.5s ease',
                      zIndex: 2
                    }} 
                  />

                  {/* Stop Label underneath */}
                  <span style={{
                    fontSize: '8.5px',
                    fontWeight: 800,
                    color: isActive ? '#FFD700' : 'white',
                    background: 'rgba(0,0,0,0.5)',
                    padding: '1px 4px',
                    borderRadius: '4px',
                    marginTop: '4px',
                    whiteSpace: 'nowrap',
                    zIndex: 2
                  }}>
                    {s.label}
                  </span>
                </div>
              );
            })}

            {/* JUMPING CAMEL CHARACTER 🐪 */}
            <div style={{
              position: 'absolute',
              // Position at coordinates of current stop, offset slightly up
              left: `${activeStop.x}%`,
              top: `${activeStop.y - 8}%`,
              transform: 'translate(-50%, -50%) scale(1.15)',
              fontSize: '28px',
              zIndex: 5,
              pointerEvents: 'none',
              // Jump bouncy bezier transition
              transition: 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}>
              🐪
            </div>

          </div>

          {/* QUIZ AND HISTORICAL INTERACTIVE PANEL */}
          {!showCard ? (
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              
              {/* QUESTION CARD */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1.5px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '24px',
                padding: '20px',
                textAlign: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                backdropFilter: 'blur(10px)'
              }}>
                <div style={{ fontSize: '10px', color: '#FFD700', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>
                  Tantangan Perhentian: {activeStop.name}
                </div>
                <div style={{ fontSize: '14.5px', fontWeight: 700, color: 'white', lineHeight: 1.5 }}>
                  {activeStop.question}
                </div>
              </div>

              {/* OPTIONS LIST */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
                {activeStop.options.map((opt, optIdx) => (
                  <button
                    key={optIdx}
                    id={`option-${optIdx}`}
                    onClick={() => handleAnswer(opt, optIdx)}
                    className="quiz-opt-btn"
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '16px',
                      color: 'white',
                      fontSize: '13.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    {optIdx === 0 ? '🅰️' : '🅱️'} {opt.text}
                  </button>
                ))}
              </div>

              {/* HELPFUL HINT */}
              {showHint && (
                <div className="quiz-hint" style={{ marginTop: 0, padding: '10px 14px', borderRadius: '12px' }}>
                  💡 {activeStop.hint}
                </div>
              )}

            </div>
          ) : (
            /* SUCCESS HISTORY REVEAL CARD */
            <div style={{
              background: 'linear-gradient(180deg, #10B98115, #065F4620)',
              border: '2px solid #10B98188',
              borderRadius: '24px',
              padding: '22px',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(16,185,129,0.2)',
              animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              width: '100%'
            }}>
              <span style={{ fontSize: '48px', display: 'block', animation: 'flanim 3s ease-in-out infinite' }}>✨</span>
              <h3 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '20px', color: '#10B981', margin: '8px 0 10px' }}>Alhamdulillah Benar!</h3>
              
              <div style={{
                background: 'rgba(0,0,0,0.25)',
                borderRadius: '16px',
                padding: '14px',
                fontSize: '12.5px',
                lineHeight: 1.5,
                color: 'rgba(255,255,255,0.9)',
                textAlign: 'left',
                marginBottom: '18px',
                fontWeight: 700
              }}>
                <strong style={{ color: '#FFD700', fontSize: '13.5px', display: 'block', marginBottom: '4px' }}>📜 Kisah Sejarah:</strong>
                {activeStop.desc}
              </div>

              <button 
                className="quiz-next-btn"
                onClick={handleNextStep}
                style={{
                  width: '100%',
                  marginTop: 0,
                  background: 'linear-gradient(135deg, #10B981, #059669)',
                  boxShadow: '0 6px 15px rgba(16,185,129,0.3)'
                }}
              >
                {currentStopIdx + 1 < STOPS.length ? 'Lanjut Perjalanan 🐪 ➡️' : 'Selesaikan Hijrah 🏆'}
              </button>
            </div>
          )}

        </div>
      )}

      {/* VICTORY OVERLAY SCREEN */}
      {isGameFinished && (
        <div className="quiz-overlay" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="quiz-card" style={{ padding: '30px 22px', textAlign: 'center', animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
            <div style={{ fontSize: '64px', animation: 'flanim 3s ease-in-out infinite' }}>🏆</div>
            <h2 className="quiz-title" style={{ marginTop: '12px', fontSize: '26px', color: '#FFD700' }}>Barakallah!</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', margin: '8px 0 16px 0', lineHeight: 1.5 }}>
              Luar biasa! Kamu berhasil mengantarkan unta `🐪` menempuh seluruh rute **Hijrah Rasulullah ﷺ** dengan menjawab kuis sejarah tanpa celah dalam <strong>{moves} langkah</strong>! 🌟
            </p>

            {/* Hijrah Review Card inside Victory Modal */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '20px',
              padding: '14px',
              textAlign: 'left',
              marginBottom: '20px',
              maxHeight: '160px',
              overflowY: 'auto'
            }}>
              <div style={{ fontWeight: 800, color: '#FFD700', fontSize: '13px', marginBottom: '4px' }}>
                🌟 Makna Peristiwa Hijrah:
              </div>
              <p style={{ fontSize: '11.5px', lineHeight: 1.5, opacity: 0.85, margin: 0, fontWeight: 700 }}>
                Hijrah Nabi Muhammad ﷺ dari Mekkah ke Madinah adalah tonggak sejarah berdirinya peradaban Islam yang damai dan bersatu. Peristiwa besar ini menjadi awal mula penanggalan Kalender Hijriah Islam.
                <br /><br />
                Dengan mempelajari kisah ini, kita belajar tentang keberanian, pengorbanan, kepatuhan, serta pertolongan Allah yang luar biasa bagi hamba-Nya yang taat.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
              <button 
                className="quiz-next-btn" 
                onClick={restartGame}
                style={{ width: '100%', marginTop: 0 }}
              >
                🎮 Main Lagi 🔄
              </button>
              <button 
                className="quiz-next-btn" 
                onClick={onBack}
                style={{ width: '100%', marginTop: 0, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: 'white' }}
              >
                🌌 Kembali ke Menu
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
