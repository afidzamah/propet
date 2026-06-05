import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

// Mapping story titles to their icons
const EMOJI_MAP = {
  // Prophets
  "Nabi Adam as.": "🧑", "Nabi Idris as.": "✍️", "Nabi Nuh as.": "🚢", "Nabi Hud as.": "🌬️", "Nabi Shaleh as.": "🐪",
  "Nabi Ibrahim as.": "🔥", "Nabi Luth as.": "🏙️", "Nabi Ismail as.": "🐑", "Nabi Ishaq as.": "🌿", "Nabi Ya'qub as.": "⭐",
  "Nabi Yusuf as.": "👑", "Nabi Ayyub as.": "💪", "Nabi Syuaib as.": "🌾", "Nabi Musa as.": "🌊", "Nabi Harun as.": "🌿",
  "Nabi Dzulkifli as.": "🌿", "Nabi Daud as.": "⭐", "Nabi Sulaiman as.": "🦋", "Nabi Ilyas as.": "⚡", "Nabi Ilyasa as.": "💧",
  "Nabi Yunus as.": "🐋", "Nabi Zakaria as.": "🌺", "Nabi Yahya as.": "🕊️", "Nabi Isa as.": "✨", "Nabi Muhammad ﷺ": "🌙",
  
  // Sahabat
  "Abu Bakar As-Shiddiq": "🌟", "Umar bin Khattab": "⚡", "Utsman bin Affan": "💎", "Ali bin Abi Thalib": "🦁",
  "Bilal bin Rabah": "🎵", "Salman Al-Farisi": "🌍", "Khadijah binti Khuwailid": "💕", "Aisyah binti Abu Bakar": "📖",
  "Abdurrahman bin Auf": "💰", "Abu Ubaidah bin Jarrah": "🛡️", "Sa'ad bin Abi Waqqas": "🏹", "Sa'ad bin Abi Waqqash": "🏹",
  "Thalhah bin Ubaidillah": "🦸", "Zubair bin Awwam": "⚔️", "Ammar bin Yasir": "💪", "Khalid bin Walid": "⚔️",
  "Hamzah bin Abdul Muthalib": "🦁", "Fatimah Az-Zahra": "🌸", "Zaid bin Haritsah": "❤️",
  
  // Wars
  "Perang Badar": "⚡", "Perang Uhud": "😔", "Perang Khandaq": "⛏️", "Perang Fathu Makkah": "🕌",
  "Perang Qadisiyah": "🏰", "Perang Yarmuk": "🌊", "Perang Mu'tah": "🏹", "Perang Tabuk": "☀️",
  "Perang Hunain": "🌲", "Perang Yamamah": "⚔️", "Pembebasan Mesir": "🦅"
};

export const BadgeCabinet = () => {
  const { badges } = useContext(AppContext);

  if (!badges || badges.length === 0) return null;

  return (
    <div id="badgeCabinet" style={{
      width: '100%',
      maxWidth: '420px',
      margin: '0 auto 10px auto',
      padding: '18px 22px',
      background: 'linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))',
      border: '2px solid rgba(255,215,0,0.15)',
      borderRadius: '28px',
      backdropFilter: 'blur(12px)',
      boxShadow: '0 16px 40px rgba(0,0,0,0.4), inset 0 0 20px rgba(255,215,0,0.05)',
      textAlign: 'center'
    }}>
      <div style={{
        fontFamily: "'Baloo 2', cursive",
        fontSize: '18px',
        color: '#FFD700',
        fontWeight: 800,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        marginBottom: '6px',
        textShadow: '0 0 10px rgba(255,215,0,0.3)'
      }}>
        🏆 Lemari Lencana Emasmu
      </div>
      <div style={{
        fontSize: '11px',
        color: 'rgba(255,255,255,0.45)',
        fontWeight: 700,
        marginBottom: '14px',
        textTransform: 'uppercase',
        letterSpacing: '1px'
      }}>
        Koleksi Bintang Emas Kisah yang Telah Kamu Selesaikan!
      </div>
      <div id="badgeList" style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '12px',
        marginBottom: '6px'
      }}>
        {badges.map((storyName) => {
          const emoji = EMOJI_MAP[storyName] || '⭐';
          return (
            <div
              key={storyName}
              className="badge-coin"
              title={`Lencana Emas: Kisah ${storyName}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: '52px',
                height: '52px',
                background: 'radial-gradient(circle, #3D2D00, #130A00)',
                border: '2px solid #FFD700',
                borderRadius: '50%',
                boxShadow: '0 0 12px rgba(255,215,0,0.25)',
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                cursor: 'help',
                position: 'relative'
              }}
            >
              <span style={{ fontSize: '22px' }}>{emoji}</span>
              <div style={{
                position: 'absolute',
                bottom: '-3px',
                right: '-3px',
                width: '17px',
                height: '17px',
                background: '#FFD700',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '9px',
                color: '#3D2D00',
                fontWeight: 800,
                boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
              }}>
                ⭐
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
