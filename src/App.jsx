import React, { useContext } from 'react';
import { AppContext, AppProvider } from './context/AppContext';
import { Starfield } from './components/Starfield';
import { BadgeCabinet } from './components/BadgeCabinet';
import { BookCard } from './components/BookCard';
import { BookReader } from './components/BookReader';
import { MemoryGame } from './components/MemoryGame';
import { PuzzleGame } from './components/PuzzleGame';
import { FinderGame } from './components/FinderGame';
import { WordGame } from './components/WordGame';
import { ArcheryGame } from './components/ArcheryGame';
import { ScaleGame } from './components/ScaleGame';
import { MapGame } from './components/MapGame';
import { MoonGame } from './components/MoonGame';
import { STORIES } from './data/stories';

const ShelfRow = ({ title, children }) => {
  const rowRef = React.useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      const card = rowRef.current.querySelector('.bcard');
      const cardWidth = card ? card.offsetWidth : 300;
      const gap = 18;
      const scrollAmount = cardWidth + gap;
      rowRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="shelf-section">
      {title && <h3 className="shelf-title">{title}</h3>}
      <div className="shelf-row-wrapper">
        <button className="shelf-arrow shelf-arrow-left" onClick={() => scroll('left')} aria-label="Scroll left">
          ←
        </button>
        <div className="shelf-row" ref={rowRef}>
          {children}
        </div>
        <button className="shelf-arrow shelf-arrow-right" onClick={() => scroll('right')} aria-label="Scroll right">
          →
        </button>
      </div>
    </div>
  );
};

const AppContent = () => {
  const {
    activeScreen,
    activeCategory,
    activeJilid,
    activeBook,
    progress,
    searchQuery,
    setSearchQuery,
    navigate
  } = useContext(AppContext);

  // Helper to calculate average progress of a list of stories
  const calculateVolumeProgress = (storyNames) => {
    if (!storyNames || storyNames.length === 0) return 0;
    let total = 0;
    storyNames.forEach(name => {
      total += progress[name] || 0;
    });
    return Math.round(total / storyNames.length);
  };

  // Lists of story names for progress calculation
  const jilid1Names = Object.values(STORIES.prophets.jilid1).map(p => p.title);
  const jilid2Names = Object.values(STORIES.prophets.jilid2).map(p => p.title);
  const jilid3Names = Object.values(STORIES.prophets.jilid3).map(p => p.title);
  const sahabatNames = [
    ...STORIES.sahabat.jilid1.map(s => s.title),
    ...STORIES.sahabat.jilid2.map(s => s.title)
  ];
  const warNames = STORIES.wars.map(w => w.title);

  // Flattened stories array for search capability
  const allStories = [
    // Prophets
    ...Object.keys(STORIES.prophets.jilid1).map(key => ({ ...STORIES.prophets.jilid1[key], category: 'prophets', jilid: 'jilid1', key })),
    ...Object.keys(STORIES.prophets.jilid2).map(key => ({ ...STORIES.prophets.jilid2[key], category: 'prophets', jilid: 'jilid2', key })),
    ...Object.keys(STORIES.prophets.jilid3).map(key => ({ ...STORIES.prophets.jilid3[key], category: 'prophets', jilid: 'jilid3', key })),
    // Sahabat
    ...STORIES.sahabat.jilid1.map((s, idx) => ({ ...s, category: 'sahabat', jilid: 'jilid1', index: idx })),
    ...STORIES.sahabat.jilid2.map((s, idx) => ({ ...s, category: 'sahabat', jilid: 'jilid2', index: idx })),
    // Wars
    ...STORIES.wars.map((w, idx) => ({ ...w, category: 'wars', jilid: 'overall', index: idx }))
  ];

  // Filtering stories based on search query
  const filteredStories = allStories.filter(story => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return false;
    
    // Match in title, description, or page text
    const inTitle = story.title.toLowerCase().includes(query);
    const inDesc = (story.desc || '').toLowerCase().includes(query);
    const inPages = story.pages.some(p => 
      (p.title || '').toLowerCase().includes(query) || 
      (p.story || p.st || '').toLowerCase().includes(query)
    );
    
    return inTitle || inDesc || inPages;
  });

  // Handle click on specific book card
  const handleOpenBook = (story) => {
    navigate('reader', story.category, story.jilid, story);
    setSearchQuery('');
  };

  // Render Play Hub (Taman Bermain Hub)
  if (activeScreen === 'play') {
    return (
      <>
        <Starfield />
        <div className="screen play-screen active" style={{ display: 'flex', flexDirection: 'column', minHeight: '90vh', padding: '20px' }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '20px' }}>
            <button 
              onClick={() => navigate('home')}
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
              ← Beranda
            </button>
            <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: '20px', fontWeight: 800, color: '#FFD700' }}>
              🎮 Taman Bermain Pintar
            </div>
            <div style={{ width: '70px' }} />
          </div>

          {/* Hub Menu */}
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
            <span style={{ fontSize: '72px', display: 'block', animation: 'flanim 3s ease-in-out infinite' }}>🎮</span>
            <h2 style={{ fontFamily: "'Baloo 2', cursive", fontSize: '24px', color: '#FFD700', margin: 0 }}>Pilih Permainanmu!</h2>
            <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', margin: '0 10px 10px' }}>
              Ayo asah daya ingat dan kecerdasanmu dengan game seru kisah-kisah Islam!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
              <button 
                onClick={() => navigate('play_memory')}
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
                <span style={{ fontSize: '20px' }}>🎴</span>
                Memori Lencana Emas
              </button>

              <button 
                onClick={() => navigate('play_puzzle')}
                className="startbtn"
                style={{ 
                  width: '100%', 
                  background: 'linear-gradient(135deg, #4ADE80, #10B981)', 
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '15px',
                  padding: '12px 0',
                  boxShadow: '0 4px 15px rgba(74,222,128,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  marginBottom: '4px'
                }}
              >
                <span style={{ fontSize: '20px' }}>🧩</span>
                Puzzle Gambar Kisah
              </button>

              <button 
                onClick={() => navigate('play_finder')}
                className="startbtn"
                style={{ 
                  width: '100%', 
                  background: 'linear-gradient(135deg, #F59E0B, #D97706)', 
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '15px',
                  padding: '12px 0',
                  boxShadow: '0 4px 15px rgba(245,158,11,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
                }}
              >
                <span style={{ fontSize: '20px' }}>🔍</span>
                Cari Benda Baik di Langit
              </button>

              <button 
                onClick={() => navigate('play_word')}
                className="startbtn"
                style={{ 
                  width: '100%', 
                  background: 'linear-gradient(135deg, #EC4899, #D946EF)', 
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '15px',
                  padding: '12px 0',
                  boxShadow: '0 4px 15px rgba(236,72,153,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
                }}
              >
                <span style={{ fontSize: '20px' }}>🔠</span>
                Susun Kata Bijak
              </button>

              <button 
                onClick={() => navigate('play_archery')}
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
                <span style={{ fontSize: '20px' }}>🏹</span>
                Memanah Target Kebaikan
              </button>

              <button 
                onClick={() => navigate('play_scale')}
                className="startbtn"
                style={{ 
                  width: '100%', 
                  background: 'linear-gradient(135deg, #F59E0B, #D97706)', 
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '15px',
                  padding: '12px 0',
                  boxShadow: '0 4px 15px rgba(245,158,11,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
                }}
              >
                <span style={{ fontSize: '20px' }}>⚖️</span>
                Timbangan Amal Baik
              </button>

              <button 
                onClick={() => navigate('play_map')}
                className="startbtn"
                style={{ 
                  width: '100%', 
                  background: 'linear-gradient(135deg, #A78BFA, #7C3AED)', 
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '15px',
                  padding: '12px 0',
                  boxShadow: '0 4px 15px rgba(167,139,250,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
                }}
              >
                <span style={{ fontSize: '20px' }}>🗺️</span>
                Jalur Hijrah
              </button>

              <button 
                onClick={() => navigate('play_moon')}
                className="startbtn"
                style={{ 
                  width: '100%', 
                  background: 'linear-gradient(135deg, #6366F1, #312E81)', 
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '15px',
                  padding: '12px 0',
                  boxShadow: '0 4px 15px rgba(99,102,241,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
                }}
              >
                <span style={{ fontSize: '20px' }}>🔭</span>
                Teropong Bulan
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Render Memory Game Screen
  if (activeScreen === 'play_memory') {
    return (
      <>
        <Starfield />
        <MemoryGame onBack={() => navigate('play')} />
      </>
    );
  }

  // Render Puzzle Game Screen
  if (activeScreen === 'play_puzzle') {
    return (
      <>
        <Starfield />
        <PuzzleGame onBack={() => navigate('play')} />
      </>
    );
  }

  // Render Finder Game Screen
  if (activeScreen === 'play_finder') {
    return (
      <>
        <Starfield />
        <FinderGame onBack={() => navigate('play')} />
      </>
    );
  }

  // Render Word Game Screen
  if (activeScreen === 'play_word') {
    return (
      <>
        <Starfield />
        <WordGame onBack={() => navigate('play')} />
      </>
    );
  }

  // Render Archery Game Screen
  if (activeScreen === 'play_archery') {
    return (
      <>
        <Starfield />
        <ArcheryGame onBack={() => navigate('play')} />
      </>
    );
  }

  // Render Scale Game Screen
  if (activeScreen === 'play_scale') {
    return (
      <>
        <Starfield />
        <ScaleGame onBack={() => navigate('play')} />
      </>
    );
  }

  // Render Map Game Screen
  if (activeScreen === 'play_map') {
    return (
      <>
        <Starfield />
        <MapGame onBack={() => navigate('play')} />
      </>
    );
  }

  // Render Moon Game Screen
  if (activeScreen === 'play_moon') {
    return (
      <>
        <Starfield />
        <MoonGame onBack={() => navigate('play')} />
      </>
    );
  }

  // Render Reader View
  if (activeScreen === 'reader' && activeBook) {
    return (
      <>
        <Starfield />
        <BookReader 
          bookData={activeBook} 
          onBack={() => {
            if (activeCategory === 'prophets') {
              navigate('catalog', 'prophets', activeJilid);
            } else if (activeCategory === 'sahabat') {
              navigate('catalog', 'sahabat', activeJilid);
            } else if (activeCategory === 'wars') {
              navigate('catalog', 'wars', 'overall');
            } else {
              navigate('home');
            }
          }}
        />
      </>
    );
  }

  return (
    <>
      <Starfield />

      {/* Floating Instagram Feedback Icon */}
      <a href="https://instagram.com/hnzdev" target="_blank" rel="noreferrer" className="ig-float" title="Kritik & Saran">
        <svg style={{ width: '24px', height: '24px' }} viewBox="0 0 24 24">
          <path fill="currentColor" d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M18,5.75A1.25,1.25 0 0,0 16.75,7A1.25,1.25 0 0,0 18,8.25A1.25,1.25 0 0,0 19.25,7A1.25,1.25 0 0,0 18,5.75Z" />
        </svg>
      </a>

      {/* DYNAMIC HEADER: Full Hero for Home, Compact Sticky Header for Inner Screens */}
      {activeScreen === 'home' && searchQuery.trim() === '' ? (
        <div className="hero" style={{ zIndex: 1, position: 'relative' }}>
          <span className="bismillah">﷽</span>
          <span className="moon">🌙</span>
          <div className="app-title" onClick={() => navigate('home')} style={{ cursor: 'pointer' }}>Kisah Para Nabi</div>
          <div className="app-sub">📖 Buku Cerita Islami untuk Si Kecil</div>
          <p className="app-desc">Kenali 25 Nabi pilihan Allah, Kisah Sahabat Nabi, dan Perang Islam dalam cerita seru penuh pelajaran! 🤲✨</p>

          {/* Global Statistics Bar */}
          <div className="stats">
            <div className="stat" onClick={() => navigate('catalog', 'prophets', 'jilid1')} style={{ cursor: 'pointer' }}>
              <span className="stat-num">25</span>
              <span className="stat-lbl">Nabi</span>
            </div>
            <div className="stat" onClick={() => navigate('catalog', 'sahabat', 'jilid1')} style={{ cursor: 'pointer' }}>
              <span className="stat-num">18</span>
              <span className="stat-lbl">Sahabat</span>
            </div>
            <div className="stat" onClick={() => navigate('catalog', 'wars', 'overall')} style={{ cursor: 'pointer' }}>
              <span className="stat-num">11</span>
              <span className="stat-lbl">Perang</span>
            </div>
          </div>

          {/* Search Bar Glassmorphism */}
          <div className="search-wrap" style={{ width: '100%', maxWidth: '420px', margin: '10px auto 20px auto', padding: '0 16px', position: 'relative', zIndex: 10 }}>
            <div className="glass-search" style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '2px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '24px',
              padding: '10px 18px',
              backdropFilter: 'blur(15px)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
              transition: 'all 0.3s ease'
            }}>
              <span style={{ fontSize: '18px', marginRight: '10px', color: 'rgba(255,215,0,0.85)', filter: 'drop-shadow(0 0 4px rgba(255,215,0,0.3))' }}>🔍</span>
              <input
                type="text"
                placeholder="Cari kisah nabi, sahabat, perang..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '14px',
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 700,
                  color: 'white',
                  padding: '2px 0'
                }}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    fontWeight: 800,
                    fontSize: '14px'
                  }}
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Achievement Badge Cabinet */}
          <BadgeCabinet />
        </div>
      ) : (
        /* COMPACT HEADER FOR CATALOG & SEARCH */
        <div className="compact-header" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 24px',
          background: 'rgba(6, 13, 36, 0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          gap: '16px',
          width: '100%',
          flexWrap: 'wrap'
        }}>
          {/* Logo & Title left */}
          <div 
            onClick={() => {
              navigate('home');
              setSearchQuery('');
            }} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              cursor: 'pointer',
              userSelect: 'none'
            }}
          >
            <span style={{ fontSize: '24px', animation: 'flanim 3.5s ease-in-out infinite' }}>🌙</span>
            <span style={{ 
              fontFamily: "'Baloo 2', cursive", 
              fontSize: '20px', 
              color: '#FFD700', 
              fontWeight: 800,
              textShadow: '0 0 10px rgba(255,215,0,0.3)'
            }}>
              Kisah Para Nabi
            </span>
          </div>

          {/* Compact Search Bar right */}
          <div style={{ flex: '1 1 260px', maxWidth: '360px', position: 'relative' }}>
            <div className="glass-search" style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '2px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '20px',
              padding: '6px 14px',
              backdropFilter: 'blur(15px)',
              transition: 'all 0.3s ease'
            }}>
              <span style={{ fontSize: '14px', marginRight: '8px', color: 'rgba(255,215,0,0.85)' }}>🔍</span>
              <input
                type="text"
                placeholder="Cari kisah..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '13px',
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 700,
                  color: 'white'
                }}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    fontWeight: 800,
                    fontSize: '12px'
                  }}
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* RENDER ACTIVE SCREEN CONTENT */}
      <div className="container" style={{ zIndex: 1, position: 'relative' }}>
        
        {/* Render Search Results if query exists */}
        {searchQuery.trim() !== '' ? (
          <div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '14px', paddingLeft: '4px' }}>
              🔍 Hasil Pencarian ({filteredStories.length})
            </div>
            
            {filteredStories.length > 0 ? (
              <ShelfRow>
                {filteredStories.map((story, idx) => (
                  <BookCard 
                    key={story.title}
                    title={story.title}
                    emoji={story.emoji || story.em}
                    accent={story.accent}
                    color={story.color}
                    desc={story.desc}
                    badgeText={story.badgeText || (story.pages ? `${story.pages.length} Halaman` : '')}
                    onClick={() => handleOpenBook(story)}
                    index={idx}
                  />
                ))}
              </ShelfRow>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: 'rgba(255,255,255,0.5)', fontWeight: 700 }}>
                Kisah tidak ditemukan. Coba ketik kata kunci lainnya! 🤲✨
              </div>
            )}
          </div>
        ) : activeScreen === 'home' ? (
          
          /* Render Main Dashboard Catalog (Jilid Covers) */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
            
            {/* SHELF FOR PROPHET JILIDS */}
            <ShelfRow title="📚 Buku Kisah Nabi Jilid 1 - 3">
              {/* JILID 1 */}
              <BookCard
                isJilid={true}
                title="Jilid 1: Adam hingga Luth"
                emoji="🧑"
                accent="#FFD700"
                desc="Kisah manusia pertama, nabi penemu tulisan, bahtera besar, hingga kota yang dihancurkan Allah."
                badgeText="✨ 7 Nabi · 74 Halaman"
                label="📖 Jilid 1"
                progressPct={calculateVolumeProgress(jilid1Names)}
                onClick={() => navigate('catalog', 'prophets', 'jilid1')}
              />

              {/* JILID 2 */}
              <BookCard
                isJilid={true}
                title="Jilid 2: Ismail hingga Harun"
                emoji="🚢"
                accent="#A78BFA"
                desc="Kisah pengorbanan, nabi paling sabar, raja Mesir, dan pembebasan Bani Israel dari kekejaman Firaun."
                badgeText="🌟 8 Nabi · 63 Halaman"
                label="📖 Jilid 2"
                labelColor="#A78BFA"
                progressPct={calculateVolumeProgress(jilid2Names)}
                onClick={() => navigate('catalog', 'prophets', 'jilid2')}
              />

              {/* JILID 3 */}
              <BookCard
                isJilid={true}
                title="Jilid 3: Dzulkifli hingga Muhammad ﷺ"
                emoji="🌙"
                accent="#4ADE80"
                desc="Kisah raja-raja nabi, nabi dalam perut ikan, lahir dari mukjizat, hingga Nabi penutup yang mulia."
                badgeText="🌟 10 Nabi · 76 Halaman"
                label="📖 Jilid 3"
                labelColor="#4ADE80"
                progressPct={calculateVolumeProgress(jilid3Names)}
                onClick={() => navigate('catalog', 'prophets', 'jilid3')}
              />
            </ShelfRow>

            {/* SHELF FOR COMPANIONS & WARS */}
            <ShelfRow title="✨ Seri Koleksi Tambahan">
              {/* KISAH SAHABAT NABI */}
              <BookCard
                isJilid={true}
                title="Kisah Sahabat Nabi ﷺ"
                emoji="⭐"
                accent="#FFD700"
                desc="Para bintang Islam pertama! Kisah para sahabat luar biasa yang penuh keberanian, pengorbanan, dan cinta."
                badgeText="⭐ 18 Sahabat · 2 Jilid · 130+ Halaman"
                label="✨ Koleksi Baru!"
                progressPct={calculateVolumeProgress(sahabatNames)}
                onClick={() => navigate('catalog', 'sahabat', 'jilid1')}
              />

              {/* KISAH PERANG ISLAM */}
              <BookCard
                isJilid={true}
                title="Kisah Perang Islam"
                emoji="⚔️"
                accent="#FCA5A5"
                desc="Kisah perang-perang besar Islam yang penuh keberanian dan pertolongan Allah! Dari Badar hingga pembebasan Mesir."
                badgeText="⚔️ 11 Perang · Zaman Nabi & Khalifah"
                label="⚔️ Koleksi Baru!"
                labelColor="#FCA5A5"
                progressPct={calculateVolumeProgress(warNames)}
                onClick={() => navigate('catalog', 'wars', 'overall')}
              />

              {/* TAMAN BERMAIN PINTAR */}
              <BookCard
                isJilid={true}
                title="Taman Bermain Pintar"
                emoji="🎮"
                accent="#38BDF8"
                desc="Ayo asah ingatanmu! Mainkan game mencocokkan Lencana Emas kisah-kisah Islami yang menyenangkan."
                badgeText="🎮 Game Ingatan · Interaktif"
                label="🎮 Bermain Game!"
                labelColor="#38BDF8"
                onClick={() => navigate('play')}
              />
            </ShelfRow>

          </div>
        ) : (
          
          /* Render Catalog Drilldown Lists (Prophets, Companions, Wars) */
          <div style={{ width: '100%' }}>
            {/* Catalog Header Navigation */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', padding: '0 4px' }}>
              <button 
                onClick={() => navigate('home')}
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
                ← Beranda Utama
              </button>

              <div style={{
                fontFamily: "'Baloo 2', cursive",
                fontSize: '15px',
                fontWeight: 800,
                color: '#FFD700'
              }}>
                {activeCategory === 'prophets' && (
                  activeJilid === 'jilid1' ? 'Nabi Jilid 1 (Adam - Luth)' :
                  activeJilid === 'jilid2' ? 'Nabi Jilid 2 (Ismail - Harun)' :
                  'Nabi Jilid 3 (Dzulkifli - Muhammad)'
                )}
                {activeCategory === 'sahabat' && `Kisah Sahabat (Jilid ${activeJilid === 'jilid1' ? '1' : '2'})`}
                {activeCategory === 'wars' && 'Kisah Perang Islam'}
              </div>
            </div>

            {/* Volume selector tabs in catalog lists */}
            {activeCategory === 'prophets' && (
              <div className="jilid-nav" style={{ marginBottom: '18px', display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button className={`jbtn ${activeJilid === 'jilid1' ? 'active' : ''}`} onClick={() => navigate('catalog', 'prophets', 'jilid1')}>📖 Jilid 1</button>
                <button className={`jbtn ${activeJilid === 'jilid2' ? 'active' : ''}`} onClick={() => navigate('catalog', 'prophets', 'jilid2')}>📖 Jilid 2</button>
                <button className={`jbtn ${activeJilid === 'jilid3' ? 'active' : ''}`} onClick={() => navigate('catalog', 'prophets', 'jilid3')}>📖 Jilid 3</button>
              </div>
            )}

            {activeCategory === 'sahabat' && (
              <div className="jilid-nav" style={{ marginBottom: '18px', display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button className={`jbtn ${activeJilid === 'jilid1' ? 'active' : ''}`} onClick={() => navigate('catalog', 'sahabat', 'jilid1')}>🌟 Jilid 1</button>
                <button className={`jbtn ${activeJilid === 'jilid2' ? 'active' : ''}`} onClick={() => navigate('catalog', 'sahabat', 'jilid2')}>⚔️ Jilid 2</button>
              </div>
            )}

            {/* List Specific Books Shelf */}
            <ShelfRow title="Pilih Judul Cerita 📖">
              {activeCategory === 'prophets' && (
                Object.keys(STORIES.prophets[activeJilid]).map((key, idx) => {
                  const p = STORIES.prophets[activeJilid][key];
                  return (
                    <BookCard 
                      key={p.title}
                      title={p.title}
                      emoji={p.em}
                      accent={p.accent}
                      color={p.color}
                      desc={p.pages[0].desc}
                      badgeText={`${p.pages.length} Halaman`}
                      onClick={() => handleOpenBook({ ...p, category: 'prophets', jilid: activeJilid, key })}
                      index={idx}
                    />
                  );
                })
              )}

              {activeCategory === 'sahabat' && (
                STORIES.sahabat[activeJilid].map((s, idx) => (
                  <BookCard 
                    key={s.title}
                    title={s.title}
                    emoji={s.emoji}
                    accent={s.accent}
                    desc={s.desc}
                    badgeText={s.badge}
                    onClick={() => handleOpenBook({ ...s, category: 'sahabat', jilid: activeJilid, index: idx })}
                    index={idx}
                  />
                ))
              )}

              {activeCategory === 'wars' && (
                STORIES.wars.map((w, idx) => (
                  <BookCard 
                    key={w.title}
                    title={w.title}
                    emoji={w.emoji}
                    accent={w.accent}
                    desc={w.desc}
                    badgeText={w.badge}
                    onClick={() => handleOpenBook({ ...w, category: 'wars', jilid: 'overall', index: idx })}
                    index={idx}
                  />
                ))
              )}
            </ShelfRow>

          </div>
        )}

      </div>

      {/* FOOTER SYSTEM */}
      <div className="footer">
        🌙 Kisah Para Nabi · 25 Nabi · 213 Halaman 🌙<br />
        ⭐ Kisah Sahabat Nabi · 18 Sahabat · 130+ Halaman ⭐<br />
        ⚔️ Kisah Perang Islam · 11 Perang · 1 File ⚔️<br />
        <span style={{ fontSize: '10px', opacity: 0.6 }}>Dibuat dengan ❤️ untuk buah hati tercinta</span><br />
        <span style={{ fontSize: '10px', opacity: 0.8 }}>Ada Kritik & Saran? Hubungi <a href="https://instagram.com/hnzdev" target="_blank" rel="noreferrer" className="ig-link">@hnzdev</a></span>
      </div>
    </>
  );
};

export const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};
export default App;
