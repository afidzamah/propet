import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

// Preset themes for Prophets
const PROPHET_THEMES = {
  adam: {
    scene: 'linear-gradient(135deg,#050A20,#0D1B4B,#1A0A3E)',
    info: 'linear-gradient(180deg,#1A1035,#0D0820)',
    text: '#FFD700',
    badge: 'rgba(255,215,0,0.15)',
    border: 'rgba(255,215,0,0.3)'
  },
  idris: {
    scene: 'linear-gradient(135deg,#0A0520,#1A1050,#0D2040)',
    info: 'linear-gradient(180deg,#0F0A28,#080518)',
    text: '#A78BFA',
    badge: 'rgba(167,139,250,0.15)',
    border: 'rgba(167,139,250,0.3)'
  },
  nuh: {
    scene: 'linear-gradient(135deg,#020C1E,#051830,#0A3868)',
    info: 'linear-gradient(180deg,#071525,#040E1A)',
    text: '#38BDF8',
    badge: 'rgba(56,189,248,0.15)',
    border: 'rgba(56,189,248,0.3)'
  },
  hud: {
    scene: 'linear-gradient(135deg,#1A0A00,#3A1500,#6B2800)',
    info: 'linear-gradient(180deg,#1A0A00,#0D0500)',
    text: '#FB923C',
    badge: 'rgba(251,146,60,0.15)',
    border: 'rgba(251,146,60,0.3)'
  },
  shaleh: {
    scene: 'linear-gradient(135deg,#001A0A,#003518,#006B30)',
    info: 'linear-gradient(180deg,#001A0A,#000D05)',
    text: '#4ADE80',
    badge: 'rgba(74,222,128,0.15)',
    border: 'rgba(74,222,128,0.3)'
  },
  ibrahim: {
    scene: 'linear-gradient(135deg,#1A0A00,#3D1A00,#7A3500)',
    info: 'linear-gradient(180deg,#1A0800,#0D0400)',
    text: '#FBBF24',
    badge: 'rgba(251,191,36,0.15)',
    border: 'rgba(251,191,36,0.3)'
  },
  luth: {
    scene: 'linear-gradient(135deg,#0A0A1A,#1A1A3E,#2A2A6A)',
    info: 'linear-gradient(180deg,#0A0A20,#050510)',
    text: '#818CF8',
    badge: 'rgba(129,140,248,0.15)',
    border: 'rgba(129,140,248,0.3)'
  }
};

// Colors helper to extract CSS colors dynamically for Sahabat / Perang
const getDynamicTheme = (accentColor, index = 0) => {
  // Safe defaults based on accentColor
  const mainColor = accentColor || '#FFD700';
  
  // Custom scenes based on index
  const scenes = [
    `linear-gradient(135deg,#1A1000,#3D2000,#6A3800)`, // Goldish
    `linear-gradient(135deg,#1A0500,#3A0E00,#6A1A00)`, // Reddish
    `linear-gradient(135deg,#001A1A,#003535,#006060)`, // Teal
    `linear-gradient(135deg,#1A0A1A,#350A35,#500A50)`, // Purple
    `linear-gradient(135deg,#0A0A00,#1A1A00,#2A2A00)`, // Yellowish Dark
    `linear-gradient(135deg,#001A0A,#003518,#006030)`, // Greenish
    `linear-gradient(135deg,#001520,#002A3D,#004060)`, // Bluish
    `linear-gradient(135deg,#0A0A20,#1A1A40,#2A2A60)`  // Dark Indigo
  ];
  
  const infos = [
    `linear-gradient(180deg,#1A0800,#0D0400)`,
    `linear-gradient(180deg,#180400,#0C0200)`,
    `linear-gradient(180deg,#001515,#000A0A)`,
    `linear-gradient(180deg,#180818,#0C040C)`,
    `linear-gradient(180deg,#0A0A00,#050500)`,
    `linear-gradient(180deg,#001508,#000A04)`,
    `linear-gradient(180deg,#001018,#00080F)`,
    `linear-gradient(180deg,#0A0A20,#050510)`
  ];
  
  const selectedIndex = index % scenes.length;
  
  return {
    scene: scenes[selectedIndex],
    info: infos[selectedIndex],
    text: mainColor,
    badge: `rgba(${hexToRgb(mainColor)}, 0.15)`,
    border: `rgba(${hexToRgb(mainColor)}, 0.3)`
  };
};

function hexToRgb(hex) {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  return result ? 
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
    '255, 215, 0';
}

export const BookCard = ({ title, emoji, accent, color, desc, badgeText, label, labelColor, onClick, progressPct, index = 0, isJilid = false }) => {
  const { progress } = useContext(AppContext);
  
  // Determine card styling theme
  let theme = PROPHET_THEMES[color] || getDynamicTheme(accent, index);

  // If it's a Jilid card, use the passed progressPct, else get it from context progress state
  const displayProgress = isJilid ? progressPct : (progress[title] || 0);

  return (
    <div 
      className={`bcard ${isJilid ? 'jcard' : 'book-card'}`}
      onClick={onClick}
      style={{
        borderRadius: isJilid ? '28px' : '22px',
        overflow: 'hidden',
        cursor: 'pointer',
        boxShadow: isJilid ? '0 16px 50px rgba(0,0,0,0.5)' : '0 8px 32px rgba(0,0,0,0.4)',
        border: '1px solid rgba(255,255,255,0.08)',
        transition: 'transform 0.25s, box-shadow 0.25s',
        transform: 'translateY(0)',
        background: isJilid ? 'linear-gradient(180deg, #0A1A3A, #1A0A35)' : 'none'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px) scale(1.01)';
        e.currentTarget.style.boxShadow = isJilid ? '0 24px 60px rgba(0,0,0,0.6)' : '0 16px 48px rgba(0,0,0,0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = isJilid ? '0 16px 50px rgba(0,0,0,0.5)' : '0 8px 32px rgba(0,0,0,0.4)';
      }}
    >
      {/* CARD SCENE / BANNER */}
      <div 
        className="cscene" 
        style={{
          height: isJilid ? '160px' : '120px',
          background: theme.scene,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Floating background elements */}
        <span className="fl" style={{ top: '10px', left: '12%', fontSize: isJilid ? '28px' : '22px', animationDelay: '0s', animationDuration: '3.5s' }}>⭐</span>
        <span className="fl" style={{ top: '14px', right: '14%', fontSize: isJilid ? '24px' : '20px', animationDelay: '0.5s', animationDuration: '4s' }}>✨</span>
        <span className="fl" style={{ bottom: '20px', left: '14%', fontSize: '22px', animationDelay: '0.3s', animationDuration: '3.8s' }}>🌙</span>
        
        {/* Main emoji character */}
        <span 
          className="bemy" 
          style={{ 
            fontSize: isJilid ? '64px' : '78px', 
            animation: 'flanim 3.5s ease-in-out infinite',
            filter: `drop-shadow(0 0 18px ${theme.text})`
          }}
        >
          {emoji || '📖'}
        </span>
      </div>

      {/* CARD BODY / INFO */}
      <div 
        className="cinfo" 
        style={{ 
          padding: isJilid ? '20px 22px 22px' : '14px 18px 16px',
          background: theme.info || 'linear-gradient(180deg, #1A0A35, #0D0820)'
        }}
      >
        {isJilid && label && (
          <span 
            className="jnum" 
            style={{ 
              color: labelColor || theme.text,
              fontFamily: "'Baloo 2', cursive",
              fontSize: '13px',
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '6px',
              display: 'block'
            }}
          >
            {label}
          </span>
        )}

        <div 
          className="cnabi" 
          style={{ 
            fontFamily: "'Baloo 2', cursive",
            fontSize: isJilid ? '22px' : '19px',
            color: 'white',
            fontWeight: 800,
            marginBottom: '4px',
            lineHeight: 1.3
          }}
        >
          {title}
        </div>

        <p 
          className="cdesc" 
          style={{ 
            fontSize: isJilid ? '12.5px' : '12px',
            color: 'rgba(255,255,255,0.65)',
            lineHeight: 1.7,
            fontWeight: 600,
            marginBottom: displayProgress > 0 ? '10px' : '14px'
          }}
        >
          {desc}
        </p>

        {/* Progress Bar inside Card */}
        {displayProgress > 0 && (
          <div style={{ marginTop: '2px', marginBottom: '14px', width: '100%', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: 700, marginBottom: '4px' }}>
              <span>Progres Baca</span>
              <span style={{ color: theme.text, fontWeight: 800 }}>{displayProgress}% Selesai</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '10px', overflow: 'hidden', width: '100%', border: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ height: '100%', background: theme.text, borderRadius: '10px', transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)', width: `${displayProgress}%` }} />
            </div>
          </div>
        )}

        {/* Badge & Chips Layout */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span 
            className="cbadge" 
            style={{ 
              display: 'inline-flex',
              alignItems: 'center',
              fontSize: '10px',
              fontWeight: 800,
              padding: '3px 11px',
              borderRadius: '20px',
              letterSpacing: '0.5px',
              background: theme.badge,
              color: theme.text,
              border: `1px solid ${theme.border}`
            }}
          >
            {badgeText || '🌟 Kisah Pilihan'}
          </span>
        </div>

        {isJilid && (
          <button 
            className="jbtn" 
            style={{
              fontFamily: "'Baloo 2', cursive",
              fontSize: '15px',
              padding: '12px 28px',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              fontWeight: 700,
              width: '100%',
              marginTop: '16px',
              background: `linear-gradient(135deg, ${theme.text}, #FF8C42)`,
              color: 'white',
              boxShadow: '0 6px 20px rgba(0,0,0,0.3)'
            }}
          >
            📖 Buka {title}
          </button>
        )}
      </div>
    </div>
  );
};
