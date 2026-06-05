import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activeScreen, setActiveScreen] = useState('home');
  const [activeCategory, setActiveCategory] = useState(null); // 'prophets' | 'sahabat' | 'wars'
  const [activeJilid, setActiveJilid] = useState(null); // 'jilid1' | 'jilid2' | 'jilid3'
  const [activeBook, setActiveBook] = useState(null); // book key or book object
  
  const [readingTheme, setReadingTheme] = useState(() => {
    return localStorage.getItem('propet_theme') || 'night';
  });

  const theme = activeScreen === 'reader' ? readingTheme : 'night';
  
  const [progress, setProgress] = useState({});
  const [badges, setBadges] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Load progress and badges from localStorage
  const loadLocalData = () => {
    const localProgress = {};
    const localBadges = [];
    
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith('propet_progress_')) {
        const storyName = key.replace('propet_progress_', '');
        localProgress[storyName] = parseInt(localStorage.getItem(key) || '0');
      } else if (key.startsWith('propet_badge_') && localStorage.getItem(key) === 'gold') {
        const storyName = key.replace('propet_badge_', '');
        localBadges.push(storyName);
      }
    }
    
    setProgress(localProgress);
    setBadges(localBadges);
  };

  useEffect(() => {
    loadLocalData();
  }, []);

  // Save reading theme preference to localStorage
  useEffect(() => {
    localStorage.setItem('propet_theme', readingTheme);
  }, [readingTheme]);

  // Sync active theme to document.body class
  useEffect(() => {
    document.body.classList.remove('theme-light', 'theme-sepia', 'theme-night');
    if (theme !== 'light') {
      document.body.classList.add('theme-' + theme);
    }
  }, [theme]);

  const updateProgress = (storyName, pct) => {
    localStorage.setItem('propet_progress_' + storyName, pct.toString());
    setProgress(prev => ({
      ...prev,
      [storyName]: pct
    }));
  };

  const awardBadge = (storyName) => {
    localStorage.setItem('propet_badge_' + storyName, 'gold');
    localStorage.setItem('propet_progress_' + storyName, '100');
    
    setProgress(prev => ({
      ...prev,
      [storyName]: 100
    }));
    
    setBadges(prev => {
      if (!prev.includes(storyName)) {
        return [...prev, storyName];
      }
      return prev;
    });
  };

  const changeTheme = (newTheme) => {
    setReadingTheme(newTheme);
  };

  const navigate = (screen, category = null, jilid = null, book = null) => {
    setActiveScreen(screen);
    if (category !== null) setActiveCategory(category);
    if (jilid !== null) setActiveJilid(jilid);
    if (book !== null) setActiveBook(book);
  };

  return (
    <AppContext.Provider value={{
      activeScreen,
      activeCategory,
      activeJilid,
      activeBook,
      theme,
      progress,
      badges,
      searchQuery,
      setSearchQuery,
      updateProgress,
      awardBadge,
      changeTheme,
      navigate,
      loadLocalData
    }}>
      {children}
    </AppContext.Provider>
  );
};
