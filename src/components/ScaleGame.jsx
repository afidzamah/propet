import React, { useState, useEffect } from 'react';
import { useAudio } from '../hooks/useAudio';

export const ScaleGame = ({ onBack }) => {
  const { 
    playCorrectSound, 
    playWrongSound, 
    playPopSound, 
    playVictorySound,
    speakWord
  } = useAudio();

  const DEEDS = [
    { id: 0, text: "Membantu Ibu merapikan rumah 🌸", type: "good", emoji: "🌸", desc: "Berbakti kepada orang tua (Birrul Walidain) adalah amalan yang sangat dicintai Allah SWT." },
    { id: 1, text: "Merapikan Mainan Sendiri 🧸", type: "good", emoji: "🧸", desc: "Merapikan mainan melatih sikap mandiri dan ikut menjaga kerapian rumah." },
    { id: 2, text: "Berebut Mainan dengan Saudara 😤", type: "bad", emoji: "😤", desc: "Berebut merusak persaudaraan. Kita harus belajar mengalah, bersabar, dan berbagi." },
    { id: 3, text: "Bicara Sopan dan Lembut 💬", type: "good", emoji: "💬", desc: "Perkataan yang baik (Qaulan Karima) adalah sedekah dan disenangi oleh Allah." },
    { id: 4, text: "Mengejek Nama Teman 😜", type: "bad", emoji: "😜", desc: "Mengejek teman sangat dilarang karena menyakiti hati dan merusak perdamaian." },
    { id: 5, text: "Membagi Makanan ke Teman 🍞", type: "good", emoji: "🍞", desc: "Suka berbagi makanan adalah sifat mulia yang mendatangkan berkah Allah." },
    { id: 6, text: "Menunda Shalat karena Bermain 😴", type: "bad", emoji: "😴", desc: "Menunda shalat membuat kita lalai. Shalat tepat waktu adalah kunci sukses dunia akhirat." },
    { id: 7, text: "Membuang Sampah pada Tempatnya 🧹", type: "good", emoji: "🧹", desc: "Kebersihan sebagian dari iman. Menjaga kebersihan adalah tanda hamba yang bertakwa." }
  ];

  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [tilt, setTilt] = useState(0); // scale tilt angle in degrees
  const [sortedDeeds, setSortedDeeds] = useState([]); // array of { emoji, type, pan: 'good' | 'bad' }
  const [score, setScore] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [flyingCard, setFlyingCard] = useState(null); // 'good' | 'bad' | null (flying state)

  // Start new game
  const restartGame = () => {
    setActiveCardIdx(0);
    setTilt(0);
    setSortedDeeds([]);
    setScore(0);
    setIsGameFinished(false);
    setFlyingCard(null);
  };

  const handleDecision = (choice) => {
    if (isGameFinished || flyingCard) return;

    const currentCard = DEEDS[activeCardIdx];
    const isCorrect = currentCard.type === choice;

    if (isCorrect) {
      // Play sound
      playCorrectSound();
      setScore(prev => prev + 1);

      // Trigger card flying animation
      setFlyingCard(choice);

      setTimeout(() => {
        // Add to sorted deeds to stack inside the pan
        setSortedDeeds(prev => [...prev, { emoji: currentCard.emoji, type: currentCard.type, pan: choice }]);
        
        // Calculate tilt
        // Good deed adds weight to left: tilt decreases (maximum -25 deg)
        // Bad deed adds weight to right: tilt increases (maximum 20 deg)
        setTilt(prev => {
          let nextTilt = prev;
          if (choice === 'good') {
            nextTilt -= 6; // Good deed weights heavier
          } else {
            nextTilt += 3.5; // Bad deed weights lighter
          }
          // Clamp values
          return Math.max(-28, Math.min(22, nextTilt));
        });

        setFlyingCard(null);

        // Advance card
        const nextIdx = activeCardIdx + 1;
        if (nextIdx < DEEDS.length) {
          setActiveCardIdx(nextIdx);
        } else {
          setIsGameFinished(true);
          playVictorySound();
          speakWord("Timbangan Amal Baik");
        }
      }, 500);

    } else {
      // Incorrect decision
      playWrongSound();
      const cardEl = document.getElementById('deed-card');
      if (cardEl) {
        cardEl.classList.add('shake-anim');
        setTimeout(() => cardEl.classList.remove('shake-anim'), 500);
      }
    }
  };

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
          ⚖️ Timbangan Amal
        </div>
        <div style={{ width: '70px' }} />
      </div>

      {/* GAME INSTRUCTIONS HEADER */}
      <div style={{
        width: '100%',
        maxWidth: '480px',
        margin: '0 auto 20px',
        textAlign: 'center',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '16px',
        padding: '10px 14px',
        fontSize: '12.5px',
        color: 'rgba(255,255,255,0.85)',
        fontWeight: 700
      }}>
        Urutkan perbuatan harian ke neraca yang benar. Jaga agar timbangan <strong style={{ color: '#10B981' }}>Amal Baik (Kiri)</strong> lebih berat! ⚖️🟢
      </div>

      {/* GAME MAIN AREA */}
      {!isGameFinished && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '480px', margin: '0 auto' }}>
          
          {/* BALANCE SCALE CONTAINER */}
          <div style={{
            position: 'relative',
            width: '100%',
            height: '240px',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '24px',
            overflow: 'hidden',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            paddingTop: '30px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
          }}>
            
            {/* CENTRAL SCALE STRUCTURE */}
            {/* Vertical Stand */}
            <div style={{
              position: 'absolute',
              bottom: '10%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '12px',
              height: '140px',
              background: 'linear-gradient(90deg, #475569, #1E293B)',
              borderRadius: '6px',
              zIndex: 1
            }}>
              {/* Stand Base */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '60px',
                height: '10px',
                background: '#1E293B',
                borderRadius: '4px'
              }} />
            </div>

            {/* Rotatable Beam */}
            <div style={{
              position: 'absolute',
              top: '55px',
              left: 'calc(50% - 110px)',
              width: '220px',
              height: '8px',
              background: 'linear-gradient(180deg, #F59E0B, #B45309)',
              borderRadius: '4px',
              transform: `rotate(${tilt}deg)`,
              transformOrigin: 'center center',
              transition: 'transform 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              zIndex: 3
            }}>
              {/* Center Pivot Pin */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '18px',
                height: '18px',
                background: '#FFD700',
                borderRadius: '50%',
                border: '2px solid #9A3412',
                boxShadow: '0 0 8px rgba(255,215,0,0.5)'
              }} />

              {/* LEFT SUSPENSION (Amal Baik) */}
              <div style={{
                position: 'absolute',
                left: '-15px',
                top: '4px',
                width: '30px',
                height: '110px',
                transform: `rotate(${-tilt}deg) translateY(${Math.abs(tilt) * 0.15}px)`,
                transformOrigin: 'center top',
                transition: 'transform 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                {/* Diagonal Strings */}
                <svg width="60" height="70" style={{ pointerEvents: 'none', position: 'absolute', top: 0 }}>
                  <line x1="30" y1="0" x2="5" y2="65" stroke="rgba(255,215,0,0.4)" strokeWidth="1.5" />
                  <line x1="30" y1="0" x2="55" y2="65" stroke="rgba(255,215,0,0.4)" strokeWidth="1.5" />
                </svg>

                {/* Left Pan */}
                <div style={{
                  position: 'absolute',
                  top: '60px',
                  width: '64px',
                  height: '12px',
                  background: 'linear-gradient(180deg, #10B981, #065F46)',
                  borderRadius: '50% 50% 10px 10px / 20% 20% 80% 80%',
                  border: '1.5px solid #34D399',
                  boxShadow: '0 4px 10px rgba(16,185,129,0.3)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'flex-start'
                }}>
                  {/* Label */}
                  <span style={{ fontSize: '7.5px', fontWeight: 900, color: 'white', marginTop: '12px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                    Baik 🟢
                  </span>

                  {/* Stacking Emojis inside Left Pan */}
                  <div style={{
                    position: 'absolute',
                    bottom: '8px',
                    display: 'flex',
                    flexWrap: 'wrap-reverse',
                    justifyContent: 'center',
                    gap: '2px',
                    width: '56px',
                    maxHeight: '40px'
                  }}>
                    {sortedDeeds.filter(d => d.pan === 'good').map((d, idx) => (
                      <span 
                        key={idx} 
                        style={{ 
                          fontSize: '13px', 
                          animation: 'qBounceIn 0.4s ease-out',
                          filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' 
                        }}
                      >
                        {d.emoji}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT SUSPENSION (Amal Buruk) */}
              <div style={{
                position: 'absolute',
                right: '-15px',
                top: '4px',
                width: '30px',
                height: '110px',
                transform: `rotate(${-tilt}deg) translateY(${Math.abs(tilt) * 0.15}px)`,
                transformOrigin: 'center top',
                transition: 'transform 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                {/* Diagonal Strings */}
                <svg width="60" height="70" style={{ pointerEvents: 'none', position: 'absolute', top: 0 }}>
                  <line x1="30" y1="0" x2="5" y2="65" stroke="rgba(239,68,68,0.4)" strokeWidth="1.5" />
                  <line x1="30" y1="0" x2="55" y2="65" stroke="rgba(239,68,68,0.4)" strokeWidth="1.5" />
                </svg>

                {/* Right Pan */}
                <div style={{
                  position: 'absolute',
                  top: '60px',
                  width: '64px',
                  height: '12px',
                  background: 'linear-gradient(180deg, #EF4444, #991B1B)',
                  borderRadius: '50% 50% 10px 10px / 20% 20% 80% 80%',
                  border: '1.5px solid #F87171',
                  boxShadow: '0 4px 10px rgba(239,68,68,0.3)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'flex-start'
                }}>
                  {/* Label */}
                  <span style={{ fontSize: '7.5px', fontWeight: 900, color: 'white', marginTop: '12px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                    Buruk 🔴
                  </span>

                  {/* Stacking Emojis inside Right Pan */}
                  <div style={{
                    position: 'absolute',
                    bottom: '8px',
                    display: 'flex',
                    flexWrap: 'wrap-reverse',
                    justifyContent: 'center',
                    gap: '2px',
                    width: '56px',
                    maxHeight: '40px'
                  }}>
                    {sortedDeeds.filter(d => d.pan === 'bad').map((d, idx) => (
                      <span 
                        key={idx} 
                        style={{ 
                          fontSize: '13px', 
                          animation: 'qBounceIn 0.4s ease-out',
                          filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' 
                        }}
                      >
                        {d.emoji}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* ACTIVE DEED CARD */}
          <div 
            id="deed-card"
            style={{
              width: '100%',
              minHeight: '130px',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
              border: '2px solid rgba(255,255,255,0.08)',
              borderRadius: '24px',
              padding: '20px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
              marginBottom: '25px',
              position: 'relative',
              // Flying animation effect if correctly guessed
              transform: flyingCard === 'good' 
                ? 'translate(-120px, -180px) scale(0.2) rotate(-15deg)'
                : flyingCard === 'bad' 
                ? 'translate(120px, -180px) scale(0.2) rotate(15deg)'
                : 'translate(0, 0) scale(1)',
              opacity: flyingCard ? 0 : 1,
              transition: flyingCard ? 'all 0.48s cubic-bezier(0.55, 0.085, 0.68, 0.53)' : 'none'
            }}
          >
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>
              Perbuatan Ke-{activeCardIdx + 1}:
            </div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: 'white', fontFamily: "'Baloo 2', cursive", lineHeight: 1.4 }}>
              {DEEDS[activeCardIdx]?.text}
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div style={{ display: 'flex', gap: '16px', width: '100%' }}>
            <button
              onClick={() => handleDecision('good')}
              className="startbtn"
              style={{
                flex: 1,
                padding: '14px 0',
                fontSize: '15px',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #10B981, #059669)',
                color: 'white',
                border: 'none',
                boxShadow: '0 4px 15px rgba(16,185,129,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              🟢 Amal Baik
            </button>
            <button
              onClick={() => handleDecision('bad')}
              className="startbtn"
              style={{
                flex: 1,
                padding: '14px 0',
                fontSize: '15px',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                color: 'white',
                border: 'none',
                boxShadow: '0 4px 15px rgba(239,68,68,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              🔴 Amal Buruk
            </button>
          </div>

        </div>
      )}

      {/* VICTORY OVERLAY SCREEN */}
      {isGameFinished && (
        <div className="quiz-overlay" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="quiz-card" style={{ padding: '30px 22px', textAlign: 'center', animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
            <div style={{ fontSize: '64px', animation: 'flanim 3s ease-in-out infinite' }}>🏆</div>
            <h2 className="quiz-title" style={{ marginTop: '12px', fontSize: '26px', color: '#FFD700' }}>Alhamdulillah!</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', margin: '8px 0 16px 0', lineHeight: 1.5 }}>
              Hebat sekali! Kamu berhasil menyortir semua 8 kartu perbuatan dengan benar! Dan lihat... timbangan <strong style={{ color: '#10B981' }}>Amal Baikmu lebih berat!</strong> ⚖️✨
            </p>

            {/* Scale final view inside Victory Modal */}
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
                📖 Hikmah Timbangan Amal:
              </div>
              <p style={{ fontSize: '11.5px', lineHeight: 1.5, opacity: 0.85, margin: 0 }}>
                Di akhirat kelak, seluruh perbuatan kita akan ditimbang di **Mizan**. Perbuatan baik akan mendatangkan pahala berlipat ganda dari Allah SWT yang pemurah, sehingga dapat menghapus kesalahan kecil kita.
                <br /><br />
                <em>"Sesungguhnya perbuatan-perbuatan baik itu menghapuskan perbuatan-perbuatan buruk."</em> (QS. Hud: 114)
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
