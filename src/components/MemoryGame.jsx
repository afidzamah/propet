import React, { useState, useEffect, useRef } from 'react';
import { useAudio } from '../hooks/useAudio';

export const MemoryGame = ({ onBack }) => {
  const { 
    playCorrectSound, 
    playWrongSound, 
    playCardFlipSound, 
    playVictorySound 
  } = useAudio();

  const [gameMode, setGameMode] = useState(null); // 'solo' or 'versus'
  const [difficulty, setDifficulty] = useState(null); // 'easy', 'medium', or 'epic'
  const [cards, setCards] = useState([]); // Solo Mode cards
  const [selectedCards, setSelectedCards] = useState([]); // Solo Mode flipped indices
  const [matchedPairs, setMatchedPairs] = useState([]); // Solo Mode matched values

  // Versus Mode Specific Boards and States
  const [cardsP1, setCardsP1] = useState([]); // Left Board - Ayah/Ibu
  const [cardsP2, setCardsP2] = useState([]); // Right Board - Anak
  const [selectedCardsP1, setSelectedCardsP1] = useState([]); // Left flipped indices
  const [selectedCardsP2, setSelectedCardsP2] = useState([]); // Right flipped indices
  const [matchedPairsP1, setMatchedPairsP1] = useState([]); // Left matched values
  const [matchedPairsP2, setMatchedPairsP2] = useState([]); // Right matched values

  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  // Versus Turn-Taking
  const [currentPlayer, setCurrentPlayer] = useState(2); // 2 = Anak, 1 = Ayah/Ibu (Anak goes first)
  const [scores, setScores] = useState({ player1: 0, player2: 0 }); // player1 = Ayah/Ibu, player2 = Anak

  const timerRef = useRef(null);

  // Emojis pool of 60 items for up to 72 cards (36 pairs)
  const EMOPIS_POOL = [
    '🚢', '🐑', '🐪', '🐟', '🐜', '⚔️', '🕌', '⛺', '⛰️', '👑',
    '🕊️', '🐦', '👶', '🛡️', '🔥', '☀️', '⭐', '🌟', '✨', '🏺',
    '📖', '🤝', '🪙', '🎴', '🧩', '🔍', '🔠', '🏹', '⚖️', '🔭',
    '🍀', '🌸', '🍇', '🍎', '🍌', '🍉', '🥥', '🍯', '🌴', '🌳',
    '🦁', '🐘', '🐎', '🐫', '🦅', 'Nom', '🦋', '🐙', '🐢', '🦀',
    '🔑', '💡', '🔔', '🎈', '🎁', '🎨', '🎺', '🚗', '🚲', '⛵'
  ];

  // Start a new game
  const startNewGame = (diff, mode = gameMode) => {
    setDifficulty(diff);
    setSelectedCards([]);
    setMatchedPairs([]);
    
    // Reset versus state
    setCurrentPlayer(2); // Anak starts
    setScores({ player1: 0, player2: 0 });
    setMatchedPairsP1([]);
    setMatchedPairsP2([]);
    setSelectedCardsP1([]);
    setSelectedCardsP2([]);
    
    setMoves(0);
    setTime(0);
    setIsGameFinished(false);
    setIsChecking(false);

    let pairsCount = 12;
    if (diff === 'easy') pairsCount = 12;          // 12 pairs = 24 cards (6 columns x 4 rows)
    else if (diff === 'medium') pairsCount = 18;     // 18 pairs = 36 cards (6 columns x 6 rows)
    else if (diff === 'epic') pairsCount = 36;         // 36 pairs = 72 cards (6 columns x 12 rows)

    const selectedEmojis = EMOPIS_POOL.slice(0, pairsCount);
    const gamePool = [...selectedEmojis, ...selectedEmojis];

    if (mode === 'solo') {
      const shuffled = gamePool
        .map((emoji, idx) => ({ id: idx, val: emoji }))
        .sort(() => Math.random() - 0.5);
      setCards(shuffled);
    } else {
      // Generate separate boards for Player 1 and Player 2
      const shuffledP1 = [...gamePool]
        .map((emoji, idx) => ({ id: idx, val: emoji }))
        .sort(() => Math.random() - 0.5);
      const shuffledP2 = [...gamePool]
        .map((emoji, idx) => ({ id: idx, val: emoji }))
        .sort(() => Math.random() - 0.5);
      
      setCardsP1(shuffledP1);
      setCardsP2(shuffledP2);
    }

    // Reset and start timer
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  // Clear timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Check victory condition (Solo)
  useEffect(() => {
    if (difficulty && gameMode === 'solo' && cards.length > 0 && matchedPairs.length === cards.length / 2) {
      if (timerRef.current) clearInterval(timerRef.current);
      setIsGameFinished(true);
      playVictorySound();
    }
  }, [matchedPairs, cards, difficulty, gameMode]);

  // Check victory condition (Versus - first to finish all pairs wins)
  useEffect(() => {
    if (difficulty && gameMode === 'versus') {
      const totalPairs = difficulty === 'easy' ? 12 : difficulty === 'medium' ? 18 : 36;
      if (cardsP1.length > 0 && cardsP2.length > 0 && (matchedPairsP1.length === totalPairs || matchedPairsP2.length === totalPairs)) {
        if (timerRef.current) clearInterval(timerRef.current);
        setIsGameFinished(true);
        playVictorySound();
      }
    }
  }, [matchedPairsP1, matchedPairsP2, cardsP1, cardsP2, difficulty, gameMode]);

  // Handle card click (Solo Mode)
  const handleCardClickSolo = (index) => {
    if (isChecking) return;
    if (selectedCards.includes(index)) return;
    if (matchedPairs.includes(cards[index].val)) return;

    playCardFlipSound();

    const newSelected = [...selectedCards, index];
    setSelectedCards(newSelected);

    if (newSelected.length === 2) {
      setMoves((prev) => prev + 1);
      setIsChecking(true);

      const firstIdx = newSelected[0];
      const secondIdx = newSelected[1];

      if (cards[firstIdx].val === cards[secondIdx].val) {
        // Matches!
        setTimeout(() => {
          setMatchedPairs((prev) => [...prev, cards[firstIdx].val]);
          setSelectedCards([]);
          setIsChecking(false);
          playCorrectSound();
        }, 500);
      } else {
        // Doesn't match!
        setTimeout(() => {
          setSelectedCards([]);
          setIsChecking(false);
          playWrongSound();
        }, 1000);
      }
    }
  };

  // Handle card click (Versus Mode - Left Board / Ayah/Ibu)
  const handleCardClickP1 = (index) => {
    if (isChecking) return;
    if (currentPlayer !== 1) return;
    if (selectedCardsP1.includes(index)) return;
    if (matchedPairsP1.includes(cardsP1[index].val)) return;

    playCardFlipSound();

    const newSelected = [...selectedCardsP1, index];
    setSelectedCardsP1(newSelected);

    if (newSelected.length === 2) {
      setMoves((prev) => prev + 1);
      setIsChecking(true);

      const firstIdx = newSelected[0];
      const secondIdx = newSelected[1];

      if (cardsP1[firstIdx].val === cardsP1[secondIdx].val) {
        // Matches!
        setTimeout(() => {
          setMatchedPairsP1((prev) => [...prev, cardsP1[firstIdx].val]);
          setSelectedCards([]); // clear global selector
          setSelectedCardsP1([]);
          setIsChecking(false);
          playCorrectSound();

          setScores((prev) => ({
            ...prev,
            player1: prev.player1 + 1
          }));
          // Giliran tetap berada di Ayah/Ibu!
        }, 500);
      } else {
        // Doesn't match!
        setTimeout(() => {
          setSelectedCardsP1([]);
          setIsChecking(false);
          playWrongSound();
          // Switch turn to Anak
          setCurrentPlayer(2);
        }, 1000);
      }
    }
  };

  // Handle card click (Versus Mode - Right Board / Anak)
  const handleCardClickP2 = (index) => {
    if (isChecking) return;
    if (currentPlayer !== 2) return;
    if (selectedCardsP2.includes(index)) return;
    if (matchedPairsP2.includes(cardsP2[index].val)) return;

    playCardFlipSound();

    const newSelected = [...selectedCardsP2, index];
    setSelectedCardsP2(newSelected);

    if (newSelected.length === 2) {
      setMoves((prev) => prev + 1);
      setIsChecking(true);

      const firstIdx = newSelected[0];
      const secondIdx = newSelected[1];

      if (cardsP2[firstIdx].val === cardsP2[secondIdx].val) {
        // Matches!
        setTimeout(() => {
          setMatchedPairsP2((prev) => [...prev, cardsP2[firstIdx].val]);
          setSelectedCards([]); // clear global selector
          setSelectedCardsP2([]);
          setIsChecking(false);
          playCorrectSound();

          setScores((prev) => ({
            ...prev,
            player2: prev.player2 + 1
          }));
          // Giliran tetap berada di Anak!
        }, 500);
      } else {
        // Doesn't match!
        setTimeout(() => {
          setSelectedCardsP2([]);
          setIsChecking(false);
          playWrongSound();
          // Switch turn to Ayah/Ibu
          setCurrentPlayer(1);
        }, 1000);
      }
    }
  };

  const handleBackClick = () => {
    if (difficulty) {
      if (timerRef.current) clearInterval(timerRef.current);
      setDifficulty(null);
      setIsGameFinished(false);
      setCards([]);
      setCardsP1([]);
      setCardsP2([]);
      setMatchedPairs([]);
      setMatchedPairsP1([]);
      setMatchedPairsP2([]);
      setSelectedCards([]);
      setSelectedCardsP1([]);
      setSelectedCardsP2([]);
    } else if (gameMode) {
      setGameMode(null);
    } else {
      onBack();
    }
  };

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getWinnerInfo = () => {
    const totalPairs = difficulty === 'easy' ? 12 : difficulty === 'medium' ? 18 : 36;
    if (matchedPairsP2.length === totalPairs) {
      return {
        title: "Anak 👦 Menang! 🏆",
        desc: `Subhanallah, hebat sekali! Anak 👦 berhasil menyelesaikan seluruh ${totalPairs} pasang lencana di papannya pertama kali! Ayah/Ibu 👨‍👩‍👦 mendapatkan skor akhir ${scores.player1} pasang. Terus pertahankan ingatan tajammu, ya! 🌟`
      };
    } else {
      return {
        title: "Ayah/Ibu 👨‍👩‍👦 Menang! 🎉",
        desc: `Pertandingan yang seru! Ayah/Ibu 👨‍👩‍👦 berhasil menyelesaikan seluruh ${totalPairs} pasang lencana di papannya pertama kali! Anak 👦 mendapatkan skor akhir ${scores.player2} pasang. Anak hebat jangan patah semangat, ayo coba lagi! 💪✨`
      };
    }
  };

  const isVersus = gameMode === 'versus';
  // Adjust card scaling for 6 columns layout (increased by 20% for better readability)
  const cardRadius = isVersus ? '5px' : '12px';
  const starSize = isVersus ? '15px' : '24px';
  const emojiSize = isVersus ? '24px' : '34px'; // Keep emoji large and clear inside the cards
  const gridGap = isVersus ? '5px' : '10px';

  return (
    <div className="screen play-screen active" style={{ display: 'flex', flexDirection: 'column', minHeight: '90vh', padding: '20px' }}>
      
      {/* HEADER BAR */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
        <button 
          onClick={handleBackClick}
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
          ← {difficulty ? 'Menu Pilihan' : gameMode ? 'Pilih Mode' : 'Pusat Bermain'}
        </button>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '20px', fontWeight: 800, color: '#FFD700' }}>
          🎴 Memori Lencana Emas
        </div>
        <div style={{ width: '70px' }} />
      </div>

      {/* MODE SELECTION MENU */}
      {!gameMode && (
        <div className="game-menu" style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          textAlign: 'center',
          gap: '20px',
          maxWidth: '480px',
          margin: '0 auto',
          padding: '25px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '24px',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          animation: 'qBounceIn 0.5s ease-out'
        }}>
          <span style={{ fontSize: '72px', display: 'block', animation: 'flanim 3s ease-in-out infinite' }}>🎴</span>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '24px', color: '#FFD700', margin: 0 }}>Pilih Mode Bermain</h2>
          <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', margin: '0 10px 10px' }}>
            Ayo latih daya ingat pintarmu! Pilih mode bermain sendiri atau versus balapan papan bersama orang tuamu:
          </p>

          <button 
            onClick={() => setGameMode('solo')}
            className="startbtn"
            style={{ 
              width: '100%', 
              background: 'linear-gradient(135deg, #FFD700, #FFA500)', 
              color: '#4A3500',
              fontWeight: 800,
              fontSize: '15px',
              padding: '12px 0',
              boxShadow: '0 4px 15px rgba(255,215,0,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            <span>🧑</span> Bermain Sendiri (Solo)
          </button>

          <button 
            onClick={() => setGameMode('versus')}
            className="startbtn"
            style={{ 
              width: '100%', 
              background: 'linear-gradient(135deg, #818CF8, #4F46E5)', 
              color: 'white',
              fontWeight: 800,
              fontSize: '15px',
              padding: '12px 0',
              boxShadow: '0 4px 15px rgba(129,140,248,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            <span>👥</span> Bapak vs Anak (Papan Sebelahan)
          </button>
        </div>
      )}

      {/* DIFFICULTY SELECTION MENU */}
      {gameMode && !difficulty && (
        <div className="game-menu" style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          textAlign: 'center',
          gap: '20px',
          maxWidth: '480px',
          margin: '0 auto',
          padding: '25px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '24px',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          animation: 'qBounceIn 0.5s ease-out'
        }}>
          <span style={{ fontSize: '64px', display: 'block' }}>
            {gameMode === 'solo' ? '🧑' : '👥'}
          </span>
          <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '24px', color: '#FFD700', margin: 0 }}>
            {gameMode === 'solo' ? 'Pilih Level Solo' : 'Pilih Level Versus'}
          </h2>
          <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', margin: '0 10px' }}>
            {gameMode === 'solo' 
              ? 'Pilih tingkat kesulitan untuk mencari pasangan lencana emas secara mandiri:'
              : 'Aturan: Masing-masing memiliki papan kartu sebelah-sebelahan. Tebakan salah giliran pindah ke lawan (papan terlock). Cepat-cepatan menyelesaikan papan!'
            }
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
            <button 
              onClick={() => startNewGame('easy')}
              className="startbtn"
              style={{ 
                width: '100%', 
                background: 'linear-gradient(135deg, #10B981, #059669)', 
                color: 'white',
                fontWeight: 800,
                fontSize: '15px',
                padding: '12px 0'
              }}
            >
              🟢 Level Mudah (12 Pasang / 24 Kartu)
            </button>
            <button 
              onClick={() => startNewGame('medium')}
              className="startbtn"
              style={{ 
                width: '100%', 
                background: 'linear-gradient(135deg, #F59E0B, #D97706)', 
                color: 'white',
                fontWeight: 800,
                fontSize: '15px',
                padding: '12px 0'
              }}
            >
              🟡 Level Sedang (18 Pasang / 36 Kartu)
            </button>
            <button 
              onClick={() => startNewGame('epic')}
              className="startbtn"
              style={{ 
                width: '100%', 
                background: 'linear-gradient(135deg, #EF4444, #B91C1C)', 
                color: 'white',
                fontWeight: 800,
                fontSize: '15px',
                padding: '12px 0',
                boxShadow: '0 4px 15px rgba(239,68,68,0.3)'
              }}
            >
              🔥 Level Epik (36 Pasang / 72 Kartu)
            </button>

            <button 
              onClick={() => setGameMode(null)}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.4)',
                fontFamily: "'Baloo 2', cursive",
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
                marginTop: '10px'
              }}
            >
              ← Kembali ke Pilihan Mode
            </button>
          </div>
        </div>
      )}

      {/* GAME BOARD SCREEN */}
      {difficulty && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: gameMode === 'versus' ? '680px' : '480px', margin: '0 auto' }}>
          
          {/* STATS BAR (SOLO) OR SCOREBOARD (VERSUS) */}
          {gameMode === 'solo' ? (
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
          ) : (
            /* VERSUS BALAPAN BOARD */
            <div style={{ width: '100%', marginBottom: '15px' }}>
              {/* Turn Announcement Banner */}
              <div style={{
                textAlign: 'center',
                padding: '10px 14px',
                borderRadius: '16px',
                fontSize: '15px',
                fontWeight: 800,
                background: currentPlayer === 2 ? 'rgba(255, 215, 0, 0.08)' : 'rgba(99, 102, 241, 0.08)',
                border: currentPlayer === 2 ? '2px solid #FFD700' : '2px solid #6366F1',
                boxShadow: currentPlayer === 2 
                  ? '0 0 15px rgba(255, 215, 0, 0.15)' 
                  : '0 0 15px rgba(99, 102, 241, 0.15)',
                color: 'white',
                marginBottom: '12px',
                transition: 'all 0.3s ease',
                animation: 'pulseSelected 1.5s infinite ease-in-out'
              }}>
                {currentPlayer === 2 ? '👦 Giliran Anak' : '👨‍👩‍👦 Giliran Ayah/Ibu'} (Buka di Papanmu!)
              </div>

              {/* Parallel Progress Tracks */}
              <div style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '12px 16px',
                marginBottom: '12px'
              }}>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', textAlign: 'center' }}>
                  🏁 Balapan Progress Papan Lencana
                </div>
                
                {/* Child Progress Track */}
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 700, marginBottom: '3px' }}>
                    <span>Anak 👦</span>
                    <span style={{ color: '#FFD700' }}>{scores.player2} / {cardsP2.length / 2} pasang</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '10px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${(scores.player2 / (cardsP2.length / 2)) * 100}%`,
                      background: 'linear-gradient(90deg, #FFD700, #FFA500)',
                      borderRadius: '10px',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                </div>

                {/* Parent Progress Track */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 700, marginBottom: '3px' }}>
                    <span>Ayah/Ibu 👨‍👩‍👦</span>
                    <span style={{ color: '#6366F1' }}>{scores.player1} / {cardsP1.length / 2} pasang</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '10px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${(scores.player1 / (cardsP1.length / 2)) * 100}%`,
                      background: 'linear-gradient(90deg, #6366F1, #4F46E5)',
                      borderRadius: '10px',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SOLO BOARD OR SIDE-BY-SIDE VERSUS BOARDS */}
          {gameMode === 'solo' ? (
            /* SOLO GRID */
            <div 
              className="memory-grid" 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(6, 1fr)',
                gap: gridGap, 
                width: '100%',
                maxWidth: '430px', // Constrain Solo board to be compact but wide enough for 6 columns
                margin: '0 auto 20px'
              }}
            >
              {cards.map((card, idx) => {
                const isFlipped = selectedCards.includes(idx) || matchedPairs.includes(card.val);
                const isMatched = matchedPairs.includes(card.val);
                
                return (
                  <div 
                    key={card.id} 
                    className={`memory-card ${isFlipped ? 'flipped' : ''}`}
                    onClick={() => handleCardClickSolo(idx)}
                    style={{
                      aspectRatio: '1',
                      perspective: '1000px',
                      cursor: isMatched ? 'default' : 'pointer'
                    }}
                  >
                    <div className="card-inner">
                      <div className="card-front" style={{ borderRadius: cardRadius }}>
                        <span className="card-icon" style={{ fontSize: starSize }}>⭐</span>
                      </div>
                      <div className={`card-back ${isMatched ? 'matched' : ''}`} style={{ borderRadius: cardRadius }}>
                        <span className="card-emoji-val" style={{ fontSize: emojiSize }}>{card.val}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* VERSUS SIDE-BY-SIDE DOUBLE GRIDS (6 COLUMNS WIDE PER PLAYER, CONSTRAINED TO 210PX) */
            <div style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              gap: '20px',
              width: '100%',
              marginBottom: '20px',
              position: 'relative'
            }}>
              
              {/* LEFT BOARD - AYAH/IBU */}
              <div style={{
                flex: '0 1 250px', // Constrained size (6 columns layout)
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                <div style={{
                  textAlign: 'center',
                  fontSize: '12px',
                  fontWeight: 800,
                  color: currentPlayer === 1 ? '#6366F1' : 'rgba(255,255,255,0.4)',
                  marginBottom: '6px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Ayah/Ibu 👨‍👩‍👦 {currentPlayer === 1 && '🟢'}
                </div>

                <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
                  <div 
                    className="memory-grid" 
                    style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(6, 1fr)', // 6 columns horizontally!
                      gap: gridGap, 
                      width: '100%',
                      maxWidth: '250px',
                      opacity: currentPlayer === 1 ? 1 : 0.35,
                      pointerEvents: currentPlayer === 1 ? 'auto' : 'none',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {cardsP1.map((card, idx) => {
                      const isFlipped = selectedCardsP1.includes(idx) || matchedPairsP1.includes(card.val);
                      const isMatched = matchedPairsP1.includes(card.val);
                      
                      return (
                        <div 
                          key={card.id} 
                          className={`memory-card ${isFlipped ? 'flipped' : ''}`}
                          onClick={() => handleCardClickP1(idx)}
                          style={{
                            aspectRatio: '1',
                            perspective: '1000px',
                            cursor: isMatched ? 'default' : 'pointer'
                          }}
                        >
                          <div className="card-inner">
                            <div className="card-front" style={{ borderRadius: cardRadius }}>
                              <span className="card-icon" style={{ fontSize: starSize }}>⭐</span>
                            </div>
                            <div className={`card-back ${isMatched ? 'matched' : ''}`} style={{ borderRadius: cardRadius }}>
                              <span className="card-emoji-val" style={{ fontSize: emojiSize }}>{card.val}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Disable Glass Overlay for P1 */}
                  {currentPlayer !== 1 && (
                    <div style={{
                      position: 'absolute',
                      left: '50%',
                      top: 0,
                      transform: 'translateX(-50%)',
                      width: '100%',
                      maxWidth: '250px',
                      height: '100%',
                      background: 'rgba(3, 8, 24, 0.6)',
                      backdropFilter: 'blur(1.5px)',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 10,
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '11px',
                      fontWeight: 800,
                      pointerEvents: 'none',
                      boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)'
                    }}>
                      🔒 Tunggu
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT BOARD - ANAK */}
              <div style={{
                flex: '0 1 250px', // Constrained size (6 columns layout)
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}>
                <div style={{
                  textAlign: 'center',
                  fontSize: '12px',
                  fontWeight: 800,
                  color: currentPlayer === 2 ? '#FFD700' : 'rgba(255,255,255,0.4)',
                  marginBottom: '6px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Anak 👦 {currentPlayer === 2 && '🟢'}
                </div>

                <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
                  <div 
                    className="memory-grid" 
                    style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(6, 1fr)', // 6 columns horizontally!
                      gap: gridGap, 
                      width: '100%',
                      maxWidth: '250px',
                      opacity: currentPlayer === 2 ? 1 : 0.35,
                      pointerEvents: currentPlayer === 2 ? 'auto' : 'none',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {cardsP2.map((card, idx) => {
                      const isFlipped = selectedCardsP2.includes(idx) || matchedPairsP2.includes(card.val);
                      const isMatched = matchedPairsP2.includes(card.val);
                      
                      return (
                        <div 
                          key={card.id} 
                          className={`memory-card ${isFlipped ? 'flipped' : ''}`}
                          onClick={() => handleCardClickP2(idx)}
                          style={{
                            aspectRatio: '1',
                            perspective: '1000px',
                            cursor: isMatched ? 'default' : 'pointer'
                          }}
                        >
                          <div className="card-inner">
                            <div className="card-front" style={{ borderRadius: cardRadius }}>
                              <span className="card-icon" style={{ fontSize: starSize }}>⭐</span>
                            </div>
                            <div className={`card-back ${isMatched ? 'matched' : ''}`} style={{ borderRadius: cardRadius }}>
                              <span className="card-emoji-val" style={{ fontSize: emojiSize }}>{card.val}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Disable Glass Overlay for P2 */}
                  {currentPlayer !== 2 && (
                    <div style={{
                      position: 'absolute',
                      left: '50%',
                      top: 0,
                      transform: 'translateX(-50%)',
                      width: '100%',
                      maxWidth: '250px',
                      height: '100%',
                      background: 'rgba(3, 8, 24, 0.6)',
                      backdropFilter: 'blur(1.5px)',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 10,
                      color: 'rgba(255,255,255,0.7)',
                      fontSize: '11px',
                      fontWeight: 800,
                      pointerEvents: 'none',
                      boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)'
                    }}>
                      🔒 Tunggu
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* RESTART BUTTON */}
          <button 
            onClick={() => startNewGame(difficulty)}
            style={{
              fontFamily: "'Baloo 2', cursive",
              fontSize: '13px',
              padding: '8px 20px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50px',
              color: '#FFD700',
              fontWeight: 800,
              cursor: 'pointer',
              marginBottom: '30px'
            }}
          >
            🔄 Ulangi Game
          </button>
        </div>
      )}

      {/* VICTORY OVERLAY MODAL */}
      {isGameFinished && difficulty && (
        <div className="quiz-overlay" style={{ animation: 'qFadeIn 0.3s ease-out' }}>
          <div className="quiz-card" style={{ padding: '35px 25px', textAlign: 'center', animation: 'qBounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
            
            {gameMode === 'solo' ? (
              /* SOLO MODE VICTORY TEXT */
              <>
                <div style={{ fontSize: '72px', animation: 'flanim 3s ease-in-out infinite' }}>🏆</div>
                <h2 className="quiz-title" style={{ marginTop: '16px', fontSize: '28px', color: '#FFD700' }}>Subhanallah!</h2>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', margin: '14px 0 24px 0', lineHeight: 1.6 }}>
                  Ingatanmu sangat hebat! Kamu berhasil mencocokkan semua Lencana Emas dalam waktu <strong>{formatTime(time)}</strong> dan hanya memerlukan <strong>{moves} langkah</strong>! 🌟
                </p>
              </>
            ) : (
              /* VERSUS MODE VICTORY TEXT */
              <>
                <div style={{ fontSize: '64px', animation: 'flanim 3s ease-in-out infinite' }}>
                  {scores.player2 > scores.player1 ? '👦🏆' : '👨‍👩‍👦🏆'}
                </div>
                <h2 className="quiz-title" style={{ marginTop: '14px', fontSize: '25px', color: '#FFD700', lineHeight: 1.3 }}>
                  {getWinnerInfo().title}
                </h2>
                <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.85)', margin: '12px 0 20px 0', lineHeight: 1.6, textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '14px', borderRadius: '16px' }}>
                  {getWinnerInfo().desc}
                </p>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px', fontWeight: 700 }}>
                  ⏱️ Waktu Selesai: {formatTime(time)} | 🔄 Total Langkah: {moves}
                </div>
              </>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
              <button 
                className="quiz-next-btn" 
                onClick={() => startNewGame(difficulty)}
                style={{ width: '100%', marginTop: 0 }}
              >
                🎮 Main Lagi 🔄
              </button>
              
              <button 
                className="quiz-next-btn" 
                onClick={() => {
                  setDifficulty(null);
                  setIsGameFinished(false);
                  setCards([]);
                  setCardsP1([]);
                  setCardsP2([]);
                  setMatchedPairs([]);
                  setMatchedPairsP1([]);
                  setMatchedPairsP2([]);
                  setSelectedCards([]);
                  setSelectedCardsP1([]);
                  setSelectedCardsP2([]);
                }}
                style={{ width: '100%', marginTop: 0, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: 'white' }}
              >
                ⚙️ Pilih Level Papan Lain
              </button>

              <button 
                className="quiz-next-btn" 
                onClick={() => {
                  setGameMode(null);
                  setDifficulty(null);
                  setIsGameFinished(false);
                  setCards([]);
                  setCardsP1([]);
                  setCardsP2([]);
                  setMatchedPairs([]);
                  setMatchedPairsP1([]);
                  setMatchedPairsP2([]);
                  setSelectedCards([]);
                  setSelectedCardsP1([]);
                  setSelectedCardsP2([]);
                }}
                style={{ width: '100%', marginTop: 0, background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', textDecoration: 'underline' }}
              >
                Ganti Mode Bermain
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
