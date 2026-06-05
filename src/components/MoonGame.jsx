import React, { useState } from 'react';
import { useAudio } from '../hooks/useAudio';

export const MoonGame = ({ onBack }) => {
  const { 
    playCorrectSound, 
    playWrongSound, 
    playPopSound, 
    playVictorySound,
    speakWord
  } = useAudio();

  const CHALLENGES = [
    {
      id: 0,
      title: "Tantangan 1: Hilal Ramadhan 🌙",
      instruction: "Cari bulan sabit tipis pertanda masuknya awal puasa Ramadhan! (Geser ke tanggal 1 atau 2)",
      targetDays: [1, 2],
      phaseName: "Hilal / Bulan Sabit Awal",
      desc: "Hilal adalah bulan sabit pertama yang sangat tipis setelah fase Bulan Baru. Penampakannya di ufuk barat sesaat setelah matahari terbenam menandakan pergantian bulan dalam kalender Hijriah, seperti mulainya ibadah puasa di bulan Ramadhan.",
      soundWord: "Hilal Ramadhan"
    },
    {
      id: 1,
      title: "Tantangan 2: Purnama Ayyamul Bidh 🌕",
      instruction: "Cari bulan purnama bulat penuh benderang tempat umat Islam disunnahkan puasa Ayyamul Bidh! (Geser ke tanggal 14 atau 15)",
      targetDays: [14, 15],
      phaseName: "Badr / Bulan Purnama",
      desc: "Bulan Purnama (Badr) terjadi saat posisi bulan berada berseberangan dengan matahari, sehingga seluruh permukaannya memantulkan cahaya matahari secara utuh ke bumi. Pada pertengahan bulan Hijriah (tanggal 13, 14, 15), umat Islam disunnahkan berpuasa tiga hari yang dinamakan Puasa Ayyamul Bidh (Hari-hari Putih) karena terangnya malam.",
      soundWord: "Bulan Purnama"
    },
    {
      id: 2,
      title: "Tantangan 3: Akhir Bulan / Bulan Mati 🌑",
      instruction: "Cari fase akhir ketika bulan meredup habis bersiap menyambut Hilal bulan baru berikutnya! (Geser ke tanggal 29 atau 30)",
      targetDays: [29, 30],
      phaseName: "Ijtima' / Bulan Mati",
      desc: "Di akhir bulan Hijriah (tanggal 29 atau 30), bulan berada sejajar di antara bumi dan matahari sehingga sisi bulan yang menghadap bumi tidak memantulkan cahaya sama sekali. Fase ini menandakan waktu pengamatan hilal baru akan segera tiba untuk mengawali lembaran bulan berikutnya.",
      soundWord: "Bulan Baru"
    }
  ];

  const [day, setDay] = useState(1);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [showSuccessCard, setShowSuccessCard] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [moves, setMoves] = useState(0);

  const getPhaseInfo = (d) => {
    if (d === 1 || d === 2) return { name: "Hilal (Bulan Sabit Sangat Tipis)", emoji: "🌙" };
    if (d >= 3 && d <= 6) return { name: "Bulan Sabit Awal (Waxing Crescent)", emoji: "🌙" };
    if (d === 7 || d === 8) return { name: "Tarbi' Awal (Setengah Bulan / First Quarter)", emoji: "🌓" };
    if (d >= 9 && d <= 13) return { name: "Bulan Cembung Awal (Waxing Gibbous)", emoji: "🌔" };
    if (d === 14 || d === 15 || d === 16) return { name: "Badr (Bulan Purnama / Full Moon)", emoji: "🌕" };
    if (d >= 17 && d <= 21) return { name: "Bulan Cembung Akhir (Waning Gibbous)", emoji: "🌖" };
    if (d === 22 || d === 23) return { name: "Tarbi' Akhir (Setengah Bulan / Third Quarter)", emoji: "🌗" };
    if (d >= 24 && d <= 28) return { name: "Bulan Sabit Akhir (Waning Crescent)", emoji: "🌙" };
    return { name: "Ijtima' (Bulan Mati / New Moon)", emoji: "🌑" };
  };

  const getMoonPath = (selectedDay) => {
    // Normalise day to 0-29
    const d = (selectedDay - 1) % 30;
    if (d === 14) {
      // Full Moon
      return "M 50 2 A 48 48 0 1 1 50 98 A 48 48 0 1 1 50 2";
    }
    if (d === 0 || d === 29) {
      // New Moon
      return "";
    }
    const isWaxing = d < 15;
    const pct = isWaxing ? (d / 15) : ((30 - d) / 15); // 0 to 1
    const r = 48;
    const rx = Math.abs(r - 2 * r * pct);
    const sweep1 = isWaxing ? 1 : 0;
    const sweep2 = pct < 0.5 ? (isWaxing ? 0 : 1) : (isWaxing ? 1 : 0);
    
    return `M 50 ${50 - r} A ${r} ${r} 0 0 ${sweep1} 50 ${50 + r} A ${rx} ${r} 0 0 ${sweep2} 50 ${50 - r}`;
  };

  const handleSliderChange = (e) => {
    const val = parseInt(e.target.value);
    setDay(val);
    playPopSound(); // play subtle click sound
  };

  const handleVerify = () => {
    if (showSuccessCard) return;

    setMoves(prev => prev + 1);
    const challenge = CHALLENGES[challengeIdx];

    if (challenge.targetDays.includes(day)) {
      playCorrectSound();
      setShowSuccessCard(true);
      setShowHint(false);
      speakWord(challenge.soundWord);
    } else {
      playWrongSound();
      setShowHint(true);
      // Shake the telescope viewfinder
      const scopeEl = document.getElementById('telescope-viewport');
      if (scopeEl) {
        scopeEl.classList.add('shake-anim');
        setTimeout(() => scopeEl.classList.remove('shake-anim'), 500);
      }
    }
  };

  const handleNextChallenge = () => {
    setShowSuccessCard(false);
    setShowHint(false);

    const nextIdx = challengeIdx + 1;
    if (nextIdx < CHALLENGES.length) {
      setChallengeIdx(nextIdx);
      // Randomise the initial day pointer so they have to adjust it again
      setDay(nextIdx === 1 ? 7 : 18);
    } else {
      setIsGameFinished(true);
      playVictorySound();
      speakWord("Astronom Cilik");
    }
  };

  const restartGame = () => {
    setDay(1);
    setChallengeIdx(0);
    setShowSuccessCard(false);
    setShowHint(false);
    setIsGameFinished(false);
    setMoves(0);
  };

  const activeChallenge = CHALLENGES[challengeIdx];
  const activePhase = getPhaseInfo(day);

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
          🔭 Teropong Fase Bulan
        </div>
        <div style={{ width: '70px' }} />
      </div>

      {/* INSTRUCTIONS */}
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
        Temukan tanggal fase bulan Hijriah yang tepat dengan menggeser lensa teropong bintang! 🌙⭐
      </div>

      {!isGameFinished && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '480px', margin: '0 auto', gap: '15px' }}>
          
          {/* CHALLENGE BANNER */}
          <div style={{
            width: '100%',
            background: 'rgba(255, 215, 0, 0.05)',
            border: '1px solid rgba(255, 215, 0, 0.25)',
            borderRadius: '16px',
            padding: '12px 16px',
            textAlign: 'center',
            boxShadow: '0 4px 15px rgba(255, 215, 0, 0.05)'
          }}>
            <div style={{ fontSize: '11px', color: '#FFD700', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
              Misi Astronomi {challengeIdx + 1}/3
            </div>
            <div style={{ fontSize: '14.5px', fontWeight: 800, color: 'white' }}>
              {activeChallenge.title}
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '4px', fontStyle: 'italic' }}>
              {activeChallenge.instruction}
            </div>
          </div>

          {/* TELESCOPE VIEWPORT */}
          <div 
            id="telescope-viewport"
            style={{
              position: 'relative',
              width: '240px',
              height: '240px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #0e1227 0%, #030408 100%)',
              border: '6px solid rgba(255, 215, 0, 0.3)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.5), inset 0 0 40px rgba(0,0,0,0.8), 0 0 20px rgba(255,215,0,0.15)',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease'
            }}
          >
            {/* Viewfinder Glass Glare */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.02) 100%)',
              pointerEvents: 'none',
              zIndex: 10
            }} />

            {/* Telescope Viewfinder Scale Lines */}
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '1px', background: 'rgba(255,255,255,0.08)', pointerEvents: 'none', zIndex: 1 }} />
            <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: '1px', background: 'rgba(255,255,255,0.08)', pointerEvents: 'none', zIndex: 1 }} />
            
            {/* Viewfinder Circle Ticks */}
            <div style={{
              position: 'absolute',
              width: '220px',
              height: '220px',
              borderRadius: '50%',
              border: '1px dashed rgba(255, 255, 255, 0.1)',
              pointerEvents: 'none',
              zIndex: 1
            }} />

            {/* Starfield twinkle background inside scope */}
            <div style={{ position: 'absolute', top: '15%', left: '25%', fontSize: '10px', opacity: 0.2 }}>⭐</div>
            <div style={{ position: 'absolute', top: '30%', right: '20%', fontSize: '8px', opacity: 0.15 }}>⭐</div>
            <div style={{ position: 'absolute', bottom: '25%', left: '35%', fontSize: '9px', opacity: 0.25 }}>⭐</div>
            <div style={{ position: 'absolute', bottom: '15%', right: '30%', fontSize: '11px', opacity: 0.1 }}>⭐</div>

            {/* DYNAMIC MOON SVG */}
            <div style={{
              width: '120px',
              height: '120px',
              position: 'relative',
              zIndex: 2,
              filter: 'drop-shadow(0 0 25px rgba(254, 240, 138, 0.45))'
            }}>
              <svg viewBox="0 0 100 100" width="100%" height="100%">
                <defs>
                  <filter id="glow-inner">
                    <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                {/* Dark Moon Base Body */}
                <circle cx="50" cy="50" r="48" fill="#141a29" />
                
                {/* Subtle Craters on Dark Side */}
                <circle cx="34" cy="38" r="5" fill="#0d111b" opacity="0.6" />
                <circle cx="44" cy="68" r="7" fill="#0d111b" opacity="0.6" />
                <circle cx="68" cy="48" r="6" fill="#0d111b" opacity="0.6" />
                <circle cx="38" cy="54" r="3" fill="#0d111b" opacity="0.4" />
                <circle cx="56" cy="32" r="4" fill="#0d111b" opacity="0.5" />

                {/* Dynamic Lit Path */}
                {day !== 30 && (
                  <path 
                    d={getMoonPath(day)} 
                    fill="#fef08a" 
                    filter="url(#glow-inner)"
                  />
                )}

                {/* Lit craters detail overlay (masked / only visible when path covers it) */}
                {day > 2 && day < 28 && (
                  <>
                    <circle cx="50" cy="50" r="48" fill="none" />
                    {/* Glowing dots or craters inside the lit part */}
                    <circle cx="58" cy="45" r="4" fill="#eab308" opacity="0.3" style={{ mixBlendMode: 'multiply' }} />
                    <circle cx="48" cy="58" r="5" fill="#eab308" opacity="0.3" style={{ mixBlendMode: 'multiply' }} />
                  </>
                )}
              </svg>
            </div>

            {/* Lens Coordinates Text */}
            <div style={{
              position: 'absolute',
              bottom: '12px',
              fontSize: '8px',
              fontFamily: 'monospace',
              color: 'rgba(255,255,255,0.4)',
              letterSpacing: '1px',
              zIndex: 3
            }}>
              AZ: {30 + day * 11}° | EL: {15 + (day % 15) * 4}°
            </div>
          </div>

          {/* DYNAMIC LENS PHASE LABEL */}
          <div style={{ textAlign: 'center' }}>
            <span style={{ 
              display: 'block', 
              fontSize: '11px', 
              fontWeight: 800, 
              color: '#FFD700', 
              textTransform: 'uppercase', 
              letterSpacing: '1.5px',
              marginBottom: '3px'
            }}>
              Fase Lensa
            </span>
            <div style={{ fontSize: '16px', fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <span>{activePhase.emoji}</span>
              <span>{activePhase.name}</span>
            </div>
          </div>

          {/* INTERACTIVE CONTROLS */}
          {!showSuccessCard ? (
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              
              {/* SLIDER CONTROLLER */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '20px',
                padding: '16px 20px',
                textAlign: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px', fontWeight: 800, color: 'rgba(255,255,255,0.85)' }}>
                  <span>📅 Tanggal Kalender</span>
                  <span style={{ color: '#FFD700' }}>Hari ke-{day} Hijriah</span>
                </div>

                <input 
                  type="range" 
                  min="1" 
                  max="30" 
                  value={day}
                  onChange={handleSliderChange}
                  className="moon-slider"
                  style={{
                    width: '100%',
                    height: '8px',
                    borderRadius: '5px',
                    outline: 'none',
                    cursor: 'pointer',
                    background: 'rgba(255,255,255,0.1)'
                  }}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', fontSize: '9px', color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>
                  <span>Hari 1 (Hilal)</span>
                  <span>Hari 15 (Purnama)</span>
                  <span>Hari 30 (Mati)</span>
                </div>
              </div>

              {/* ACTION LOCK BUTTON */}
              <button
                className="quiz-next-btn"
                onClick={handleVerify}
                style={{
                  width: '100%',
                  marginTop: 0,
                  background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
                  boxShadow: '0 6px 15px rgba(29,78,216,0.3)',
                  fontSize: '15px'
                }}
              >
                Kunci Koordinat Teropong 🔭
              </button>

              {/* HINT DISPLAY */}
              {showHint && (
                <div className="quiz-hint" style={{ marginTop: 0, padding: '10px 14px', borderRadius: '12px', textAlign: 'center' }}>
                  💡 Coba geser tanggal lebih mendekati petunjuk rasi bintang target!
                </div>
              )}

            </div>
          ) : (
            /* SUCCESS CHALLENGE REVEAL CARD */
            <div style={{
              background: 'linear-gradient(180deg, #10B98115, #065F4620)',
              border: '2px solid #10B98188',
              borderRadius: '24px',
              padding: '20px',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(16,185,129,0.2)',
              animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              width: '100%'
            }}>
              <span style={{ fontSize: '48px', display: 'block', animation: 'flanim 3s ease-in-out infinite' }}>✨</span>
              <h3 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '20px', color: '#10B981', margin: '4px 0 8px' }}>Misi Berhasil Terkunci!</h3>
              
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
                <strong style={{ color: '#FFD700', fontSize: '13px', display: 'block', marginBottom: '4px' }}>📖 Pelajaran Astronomi Islam:</strong>
                {activeChallenge.desc}
              </div>

              <button 
                className="quiz-next-btn"
                onClick={handleNextChallenge}
                style={{
                  width: '100%',
                  marginTop: 0,
                  background: 'linear-gradient(135deg, #10B981, #059669)',
                  boxShadow: '0 6px 15px rgba(16,185,129,0.3)'
                }}
              >
                {challengeIdx + 1 < CHALLENGES.length ? 'Misi Berikutnya 🚀' : 'Selesaikan Pelatihan Astronomi 🏆'}
              </button>
            </div>
          )}

        </div>
      )}

      {/* VICTORY OVERLAY */}
      {isGameFinished && (
        <div className="quiz-overlay" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="quiz-card" style={{ padding: '30px 22px', textAlign: 'center', animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
            <div style={{ fontSize: '64px', animation: 'flanim 3s ease-in-out infinite' }}>🏆</div>
            <h2 className="quiz-title" style={{ marginTop: '12px', fontSize: '26px', color: '#FFD700' }}>Barakallah!</h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', margin: '8px 0 16px 0', lineHeight: 1.5 }}>
              Luar biasa! Kamu berhasil menamatkan seluruh misi pelatihan teropong bulan **Astronom Cilik Muslim** dengan memecahkan 3 tebakan koordinat fase bulan secara akurat dalam <strong>{moves} percobaan</strong>! 🔭🌙
            </p>

            {/* Hijri Calendar Edu Card */}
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
                ⭐ Kalender Hijriah & Astronomi Islam:
              </div>
              <p style={{ fontSize: '11.5px', lineHeight: 1.5, opacity: 0.85, margin: 0, fontWeight: 700 }}>
                Sistem kalender Hijriah adalah sistem penanggalan berbasis perputaran bulan mengelilingi bumi (Qamariyah). Sistem ini diprakarsai oleh Khalifah Umar bin Khattab ra., berpatokan pada peristiwa penting Hijrah Rasulullah ﷺ dari Mekkah ke Madinah.
                <br /><br />
                Dengan mengamati fase bulan, umat Islam dapat menghitung pergantian bulan secara mandiri dan menentukan waktu ibadah seperti Puasa Ramadhan, Hari Raya Idul Fitri, Hari Raya Idul Adha, dan Haji.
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
