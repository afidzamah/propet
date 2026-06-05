import React, { useState, useEffect, useContext, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { QuizOverlay } from './QuizOverlay';
import { useAudio } from '../hooks/useAudio';

export const BookReader = ({ bookData, onBack }) => {
  const { progress, updateProgress, theme, changeTheme } = useContext(AppContext);
  const { 
    isSpeaking, 
    isPlayingMusic, 
    startNarration, 
    stopNarration, 
    startAmbientMusic, 
    stopAmbientMusic, 
    playCorrectSound, 
    playWrongSound,
    playEmojiSound
  } = useAudio();

  const [pageIndex, setPageIndex] = useState(0);
  const [visitedPages, setVisitedPages] = useState(new Set([0]));
  const [showQuiz, setShowQuiz] = useState(false);
  const [savedPage, setSavedPage] = useState(0);
  const scrollRef = useRef(null);

  const pages = bookData.pages || [];
  const totalPages = pages.length;
  const storyTitle = bookData.title;

  // Load saved page for resume feature
  useEffect(() => {
    const saved = localStorage.getItem(`propet_resume_${storyTitle}`);
    if (saved) {
      const idx = parseInt(saved, 10);
      if (idx > 0 && idx < totalPages) {
        setSavedPage(idx);
      }
    }
  }, [storyTitle, totalPages]);

  // Track page visits and update reading progress
  useEffect(() => {
    setVisitedPages(prev => {
      const updated = new Set(prev);
      updated.add(pageIndex);
      
      // Calculate progress percentage
      const pct = Math.round((updated.size / totalPages) * 100);
      const currentSavedProgress = progress[storyTitle] || 0;
      
      if (pct > currentSavedProgress) {
        updateProgress(storyTitle, pct);
      }
      return updated;
    });

    // Auto-scroll reader window to top when page changes
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }

    // Stop speaking when page changes
    stopNarration();

    // Save current page as resume point (only if not on cover)
    if (pageIndex > 0 && pageIndex < totalPages) {
      localStorage.setItem(`propet_resume_${storyTitle}`, pageIndex.toString());
    }
  }, [pageIndex, totalPages, storyTitle]);

  // Clean up audio on back click
  const handleBack = () => {
    stopNarration();
    stopAmbientMusic();
    onBack();
  };

  const getPageData = (page) => {
    const isCover = !!page.cover;
    
    if (isCover) {
      return {
        isCover: true,
        title: page.title || bookData.title,
        sub: page.sub || '',
        desc: page.desc || bookData.desc || '',
        em: page.em || bookData.emoji || '📖',
        cs: page.cs || 'adam-cs',
        cb: page.cb || 'adam-cb',
        sb: page.sb || 'adam-sb',
        bg: page.bg || '',
        cbg: page.cbg || ''
      };
    }

    // Content page normalization
    const scene = page.sc || page.scene || '';
    
    let story = '';
    if (page.st) {
      story = page.st;
    } else if (page.story) {
      // Convert brackets like [highlight] to HTML tag, and linebreaks to <br>
      story = page.story
        .replace(/\[(.*?)\]/g, '<span class="hl">$1</span>')
        .replace(/\n/g, '<br>');
    }

    // Convert target emojis into clickable spans
    const targetEmojis = ['🐑', '🌊', '🌬️', '🐦', '🕊️', '👶', '⚔️', '🛡️', '🔥', '☀️', '⭐', '🌟', '✨'];
    const emojiRegex = new RegExp(`(${targetEmojis.join('|')})`, 'g');
    story = story.replace(emojiRegex, '<span class="click-emoji" data-emoji="$1">$1</span>');

    const badge = page.badge || '';
    const title = page.title || '';
    
    // Resolve tipIcon safely (avoiding color scheme strings in page.tip)
    let tipIcon = '💡';
    if (page.tipicon) {
      tipIcon = page.tipicon;
    } else if (page.tip && !page.tip.startsWith('#') && !page.tip.includes(',')) {
      tipIcon = page.tip;
    }

    const tipText = page.tiptext || '';
    const className = page.cls || '';

    // Color theme overrides (Sahabat uses these properties)
    const bg = page.bg || '';
    const cbg = page.cbg || '';
    const tc = page.tc || '';
    const bc = page.bc || '';

    // Build custom styling for the lesson/tip box
    let tipStyle = {};
    if (page.tip && page.tip.includes(',')) {
      const parts = page.tip.split(',');
      if (parts.length === 3) {
        tipStyle = {
          background: parts[0],
          color: parts[1],
          borderColor: parts[2],
          border: '2px dashed'
        };
      }
    } else {
      tipStyle = {
        color: tc || 'inherit',
        borderColor: bc || bookData.accent || '#FFD700',
        border: '2px dashed'
      };
    }

    return {
      isCover: false,
      scene,
      story,
      badge,
      title,
      tipIcon,
      tipText,
      className,
      bg,
      cbg,
      tc,
      bc,
      tipStyle
    };
  };

  const currentPage = pages[pageIndex];
  const pageData = getPageData(currentPage);

  // Play narration of current page content
  const handleToggleNarration = () => {
    if (isSpeaking) {
      stopNarration();
    } else {
      if (pageData.isCover) {
        startNarration(pageData.title, pageData.desc, "Ayo ketuk mulai membaca untuk membaca kisah lengkapnya!");
      } else {
        startNarration(pageData.title, pageData.story, pageData.tipText);
      }
    }
  };

  const handleToggleMusic = () => {
    if (isPlayingMusic) {
      stopAmbientMusic();
    } else {
      startAmbientMusic();
    }
  };

  const handleStoryClick = (e) => {
    const target = e.target;
    if (target && target.classList.contains('click-emoji')) {
      const emoji = target.getAttribute('data-emoji');
      if (emoji) {
        playEmojiSound(emoji);
        target.classList.remove('bounce-animation');
        void target.offsetWidth; // force reflow
        target.classList.add('bounce-animation');
      }
    }
  };

  return (
    <div className="screen book-screen active" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* READER TOPBAR */}
      <div className="book-topbar" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <button className="back-btn" onClick={handleBack}>← Beranda</button>
          <div className="topbar-title">{storyTitle}</div>
          <div className="topbar-count">
            {pageIndex === 0 ? 'Sampul' : `Hal ${pageIndex}/${totalPages - 1}`}
          </div>
        </div>

        {/* Reader Controls (Theme, Narration, Music) */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '8px',
          marginTop: '8px',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          {/* Theme toggles */}
          <div style={{ display: 'flex', gap: '6px' }} className="theme-toggles">
            <button 
              onClick={() => changeTheme('light')} 
              className={`ctrl-btn ${theme === 'light' ? 'active' : ''}`}
              style={{
                fontSize: '11px',
                padding: '4px 10px',
                borderRadius: '12px',
                background: theme === 'light' ? '#FFD700' : 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: theme === 'light' ? '#000' : 'rgba(255,255,255,0.6)',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ☀️ Terang
            </button>
            <button 
              onClick={() => changeTheme('sepia')} 
              className={`ctrl-btn ${theme === 'sepia' ? 'active' : ''}`}
              style={{
                fontSize: '11px',
                padding: '4px 10px',
                borderRadius: '12px',
                background: theme === 'sepia' ? '#FFD700' : 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: theme === 'sepia' ? '#000' : 'rgba(255,255,255,0.6)',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              🍂 Sepia
            </button>
            <button 
              onClick={() => changeTheme('night')} 
              className={`ctrl-btn ${theme === 'night' ? 'active' : ''}`}
              style={{
                fontSize: '11px',
                padding: '4px 10px',
                borderRadius: '12px',
                background: theme === 'night' ? '#FFD700' : 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: theme === 'night' ? '#000' : 'rgba(255,255,255,0.6)',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              🌙 Malam
            </button>
          </div>

          {/* Narration & Music */}
          <div style={{ display: 'flex', gap: '6px' }}>
            <button 
              onClick={handleToggleNarration}
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: '11px',
                padding: '4px 10px',
                borderRadius: '12px',
                background: isSpeaking ? 'rgba(239,68,68,0.2)' : 'rgba(255,215,0,0.1)',
                border: isSpeaking ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,215,0,0.25)',
                color: isSpeaking ? '#EF4444' : '#FFD700',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              {isSpeaking ? '⏹️ Hentikan' : '🔊 Narasi'}
            </button>
            <button 
              onClick={handleToggleMusic}
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: '11px',
                padding: '4px 10px',
                borderRadius: '12px',
                background: isPlayingMusic ? 'rgba(239,68,68,0.2)' : 'rgba(56,189,248,0.1)',
                border: isPlayingMusic ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(56,189,248,0.25)',
                color: isPlayingMusic ? '#EF4444' : '#38BDF8',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              {isPlayingMusic ? '⏹️ Musik' : '🎵 Musik'}
            </button>
          </div>
        </div>
      </div>

      {/* READING SESSION PROGRESS BAR */}
      <div className="prog-wrap">
        <div className="prog-track">
          <div 
            className="prog-fill" 
            style={{ 
              width: `${Math.round((visitedPages.size / totalPages) * 100)}%`,
              background: bookData.accent || '#FFD700'
            }}
          />
        </div>
        <div className="prog-label">
          <span>Halaman Selesai Dibaca</span>
          <span>{Math.round((visitedPages.size / totalPages) * 100)}%</span>
        </div>
      </div>

      {/* PAGINATION DOTS ROW */}
      <div className="dots-row">
        {pages.map((_, idx) => (
          <button
            key={idx}
            className={`dot ${pageIndex === idx ? 'active' : ''} ${visitedPages.has(idx) ? 'visited' : ''}`}
            onClick={() => setPageIndex(idx)}
            style={{
              borderColor: pageIndex === idx ? (bookData.accent || '#FFD700') : 'rgba(255,255,255,0.2)',
              color: bookData.accent || '#FFD700',
              transform: pageIndex === idx ? 'scale(1.3)' : 'scale(1)'
            }}
          />
        ))}
      </div>

      {/* BOOK READER CONTAINER */}
      <div className="book-wrap" ref={scrollRef} style={{ flex: 1, overflowY: 'auto', paddingBottom: '30px' }}>
        
        {/* Render Cover Page */}
        {pageData.isCover ? (
          <div className={`page active cover-body ${pageData.cb || ''}`} style={{
            background: pageData.bg || 'none',
            display: 'block'
          }}>
            {/* Cover Scene Banner */}
            <div className={`cover-scene-div ${pageData.cs || ''}`} style={{
              background: pageData.bg || 'none'
            }}>
              <span className="fl" style={{ top: '8px', left: '14%', fontSize: '24px' }}>🌙</span>
              <span className="fl" style={{ top: '10px', right: '16%', fontSize: '20px' }}>⭐</span>
              <span style={{ fontSize: '78px', animation: 'flanim 3.5s ease-in-out infinite', display: 'block' }}>{pageData.em}</span>
            </div>
            
            {/* Cover Content */}
            <div className="cover-body-content" style={{ padding: '20px', textAlign: 'center' }}>
              <div className="cover-h" style={{ color: bookData.accent || '#FFD700' }}>{pageData.title}</div>
              <div className="cover-s">{pageData.sub}</div>
              <p className="cover-p">{pageData.desc}</p>
              
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '10px' }}>
                <button 
                  className="startbtn" 
                  onClick={() => setPageIndex(1)}
                  style={{
                    background: savedPage > 0 ? 'rgba(255,255,255,0.06)' : `linear-gradient(135deg, ${bookData.accent || '#FFD700'}, #FF8C42)`,
                    border: savedPage > 0 ? '2px solid rgba(255,255,255,0.15)' : 'none',
                    color: 'white',
                    padding: '11px 24px',
                    fontSize: '15px'
                  }}
                >
                  {savedPage > 0 ? 'Ulangi Cerita 🔄' : 'Mulai Membaca 📖'}
                </button>
                
                {savedPage > 0 && (
                  <button 
                    className="startbtn" 
                    onClick={() => setPageIndex(savedPage)}
                    style={{
                      background: `linear-gradient(135deg, ${bookData.accent || '#FFD700'}, #FF8C42)`,
                      color: 'white',
                      padding: '11px 24px',
                      fontSize: '15px'
                    }}
                  >
                    Lanjutkan: Hal {savedPage} ➡️
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Render Content Page */
          <div 
            className={`page active ${pageData.className || ''}`}
            style={{ 
              background: pageData.bg || 'none',
              display: 'block'
            }}
          >
            {/* Page Scene Illustration */}
            <div 
              className="scene" 
              style={{ background: pageData.bg || 'none' }}
              dangerouslySetInnerHTML={{ __html: pageData.scene }}
            />

            {/* Page Text & Lesson */}
            <div 
              className="content" 
              style={{ background: pageData.cbg || 'none' }}
            >
              {pageData.badge && (
                <span className="badge" style={{ background: pageData.bc || bookData.accent || '#FFD700' }}>
                  {pageData.badge}
                </span>
              )}
              
              <div className="ptitle" style={{ color: pageData.tc || 'inherit' }}>
                {pageData.title}
              </div>
              
              <p 
                className="story" 
                style={{ color: pageData.tc || 'inherit' }}
                dangerouslySetInnerHTML={{ __html: pageData.story }}
                onClick={handleStoryClick}
              />

              {/* Tip Box */}
              {pageData.tipText && (
                <div 
                  className="tipbox" 
                  style={pageData.tipStyle}
                >
                  <span className="tipicon">{pageData.tipIcon}</span>
                  <div>{pageData.tipText}</div>
                </div>
              )}
            </div>

            {/* Reader Footer Navigation */}
            <div className="nav" style={{ background: pageData.cbg || 'none' }}>
              <button 
                className="nbtn" 
                onClick={() => setPageIndex(prev => prev - 1)}
                style={{ 
                  background: 'rgba(255,255,255,0.15)', 
                  color: 'white',
                  visibility: pageIndex > 0 ? 'visible' : 'hidden'
                }}
              >
                ⬅️ Sebelumnya
              </button>

              <span className="pinfo">
                Hal {pageIndex} / {totalPages - 1}
              </span>

              {pageIndex < totalPages - 1 ? (
                <button 
                  className="nbtn" 
                  onClick={() => setPageIndex(prev => prev + 1)}
                  style={{ background: `linear-gradient(135deg, ${bookData.accent || '#FFD700'}, #FF8C42)`, color: 'white' }}
                >
                  Selanjutnya ➡️
                </button>
              ) : (
                <button 
                  className="nbtn" 
                  onClick={() => setShowQuiz(true)}
                  style={{ background: 'linear-gradient(135deg, #10B981, #059669)', color: 'white' }}
                >
                  Kuis Pintar 🏆
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* QUIZ OVERLAY MODAL */}
      {showQuiz && (
        <QuizOverlay 
          storyTitle={storyTitle}
          onComplete={() => {
            setShowQuiz(false);
            localStorage.removeItem(`propet_resume_${storyTitle}`);
            handleBack(); // Return to catalog to see the gold badge cabinet populated
          }}
          onClose={() => setShowQuiz(false)}
          playCorrectSound={playCorrectSound}
          playWrongSound={playWrongSound}
        />
      )}
    </div>
  );
};
