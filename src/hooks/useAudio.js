import { useState, useEffect, useRef } from 'react';

export const useAudio = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  
  const synthRef = useRef(null);
  const audioCtxRef = useRef(null);
  const musicIntervalRef = useRef(null);

  // Stop narration on unmount
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (musicIntervalRef.current) {
        clearInterval(musicIntervalRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Text-To-Speech (TTS) Narration
  const startNarration = (title, story, tiptext) => {
    if (!window.speechSynthesis) {
      alert("Maaf, HP/browser kamu belum mendukung suara narasi cerita.");
      return;
    }
    
    window.speechSynthesis.cancel(); // Stop any active speech

    // Clean story text from markdown HTML formatting (e.g. <em>, <strong>, <span class="hl">, etc.)
    const cleanHTML = (html) => {
      return html
        .replace(/<[^>]*>/g, ' ')
        .replace(/[\[\]]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    };

    const cleanTitle = cleanHTML(title);
    const cleanStory = cleanHTML(story);
    const cleanTip = cleanHTML(tiptext);

    const textToSpeak = `${cleanTitle}. ${cleanStory}. Ingat ya anak pintar: ${cleanTip}`;
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'id-ID';
    
    // Find Indonesian voice
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find(v => v.lang.includes('id') || v.name.toLowerCase().includes('indonesia'));
    if (idVoice) {
      utterance.voice = idVoice;
    }
    
    utterance.rate = 0.90; // Slightly slower for kids
    utterance.pitch = 1.15; // Friendly high pitch for kids
    
    utterance.onend = () => {
      setIsSpeaking(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
    };
    
    synthRef.current = utterance;
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const stopNarration = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  // Ambient Lullaby Music Synthesizer
  const startAmbientMusic = () => {
    if (isPlayingMusic) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;
    setIsPlayingMusic(true);

    // C Pentatonic Major Scale
    const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];
    const pattern = [0, 2, 4, 3, 5, 7, 6, 8, 7, 5, 4, 2];
    let noteIndex = 0;

    const playNote = () => {
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      
      const freq = scale[pattern[noteIndex % pattern.length]];
      noteIndex++;

      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.15);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 2.6);
    };

    playNote();
    musicIntervalRef.current = setInterval(playNote, 1300);
  };

  const stopAmbientMusic = () => {
    setIsPlayingMusic(false);
    if (musicIntervalRef.current) {
      clearInterval(musicIntervalRef.current);
      musicIntervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  // Sound Effects
  const playCorrectSound = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          gain.gain.setValueAtTime(0, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.7);
        } catch (e) {}
      }, idx * 100);
    });

    // Close context after chime finishes
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1500);
  };

  const playWrongSound = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(90, ctx.currentTime + 0.5);
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.08);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.7);
    } catch (e) {}

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1000);
  };

  // Synthesizers for Interactive Emoji Sounds
  const playSheepSound = (ctx) => {
    try {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator(); // vibrato LFO
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(185, ctx.currentTime + 0.5);

      osc2.frequency.setValueAtTime(15, ctx.currentTime); // 15Hz vibrato
      lfoGain.gain.setValueAtTime(20, ctx.currentTime);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(950, ctx.currentTime);
      filter.Q.setValueAtTime(1.8, ctx.currentTime);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.08);
      gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);

      osc2.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc2.start();
      osc.stop(ctx.currentTime + 0.55);
      osc2.stop(ctx.currentTime + 0.55);
    } catch (e) {}
  };

  const playSplashSound = (ctx) => {
    try {
      const bufferSize = ctx.sampleRate * 0.75;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(250, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.25);
      filter.frequency.exponentialRampToValueAtTime(250, ctx.currentTime + 0.7);
      filter.Q.setValueAtTime(1.8, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();
      noise.stop(ctx.currentTime + 0.75);
    } catch (e) {}
  };

  const playChirpSound = (ctx) => {
    try {
      // First quick chirp
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(1100, ctx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(2900, ctx.currentTime + 0.1);
      
      gain1.gain.setValueAtTime(0, ctx.currentTime);
      gain1.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.02);
      gain1.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
      
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(ctx.currentTime + 0.12);

      // Second chirp delayed
      setTimeout(() => {
        try {
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.type = 'sine';
          osc2.frequency.setValueAtTime(1300, ctx.currentTime);
          osc2.frequency.exponentialRampToValueAtTime(3100, ctx.currentTime + 0.1);
          
          gain2.gain.setValueAtTime(0, ctx.currentTime);
          gain2.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.02);
          gain2.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
          
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          osc2.start();
          osc2.stop(ctx.currentTime + 0.12);
        } catch (err) {}
      }, 120);
    } catch (e) {}
  };

  const playSwordSound = (ctx) => {
    try {
      const freqs = [780, 1020, 1380, 1600];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = (idx % 2 === 0) ? 'triangle' : 'sawtooth';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(freq - 150, ctx.currentTime + 0.3);
        
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.03, ctx.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      });
    } catch (e) {}
  };

  const playFireSound = (ctx) => {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(90, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(200, ctx.currentTime + 0.45);
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);

      // Crackles
      for (let i = 0; i < 4; i++) {
        setTimeout(() => {
          try {
            const crackle = ctx.createOscillator();
            const cGain = ctx.createGain();
            crackle.type = 'sawtooth';
            crackle.frequency.setValueAtTime(Math.random() * 1500 + 1200, ctx.currentTime);
            cGain.gain.setValueAtTime(0, ctx.currentTime);
            cGain.gain.linearRampToValueAtTime(0.02, ctx.currentTime + 0.002);
            cGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.015);
            crackle.connect(cGain);
            cGain.connect(ctx.destination);
            crackle.start();
            crackle.stop(ctx.currentTime + 0.02);
          } catch (e) {}
        }, Math.random() * 350);
      }
    } catch (e) {}
  };

  const playSparkleSound = (ctx) => {
    try {
      const freqs = [880.00, 987.77, 1174.66, 1318.51, 1567.98];
      freqs.forEach((freq, idx) => {
        setTimeout(() => {
          try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.03, ctx.currentTime + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.4);
          } catch (e) {}
        }, idx * 50);
      });
    } catch (e) {}
  };

  const playBabySound = (ctx) => {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);

      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance("gugu gaga!");
        utt.lang = 'id-ID';
        utt.pitch = 1.8;
        utt.rate = 1.3;
        window.speechSynthesis.speak(utt);
      }
    } catch (e) {}
  };

  const playEmojiSound = (emoji) => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();

    if (emoji === '🐑') {
      playSheepSound(ctx);
    } else if (emoji === '🌊' || emoji === '🌬️') {
      playSplashSound(ctx);
    } else if (emoji === '🐦' || emoji === '🕊️') {
      playChirpSound(ctx);
    } else if (emoji === '⚔️' || emoji === '🛡️') {
      playSwordSound(ctx);
    } else if (emoji === '🔥' || emoji === '☀️') {
      playFireSound(ctx);
    } else if (emoji === '⭐' || emoji === '🌟' || emoji === '✨') {
      playSparkleSound(ctx);
    } else if (emoji === '👶') {
      playBabySound(ctx);
    } else {
      playSparkleSound(ctx);
    }

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1500);
  };

  const playPopSound = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.08);
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {}

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 150);
  };

  const playCardFlipSound = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(350, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.12);
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 300);
  };

  const playVictorySound = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          
          gain.gain.setValueAtTime(0, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.start();
          osc.stop(ctx.currentTime + 1.3);
        } catch (e) {}
      }, idx * 90);
    });

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 2500);
  };

  const speakWord = (word) => {
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(`Hebat! Kamu menyusun kata: ${word}`);
      utterance.lang = 'id-ID';
      
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find(v => v.lang.includes('id') || v.name.toLowerCase().includes('indonesia'));
      if (idVoice) {
        utterance.voice = idVoice;
      }
      
      utterance.rate = 1.0;
      utterance.pitch = 1.25; // Friendly voice
      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  };

  return {
    isSpeaking,
    isPlayingMusic,
    startNarration,
    stopNarration,
    startAmbientMusic,
    stopAmbientMusic,
    playCorrectSound,
    playWrongSound,
    playEmojiSound,
    playCardFlipSound,
    playVictorySound,
    playPopSound,
    speakWord
  };
};
