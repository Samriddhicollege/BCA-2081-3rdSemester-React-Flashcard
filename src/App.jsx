import React, { useState, useEffect, useCallback } from 'react';
import { Card } from './components/Card';
import LevelSelector from './components/LevelSelector';
import soundManager from './utils/soundUtils';
import './index.css';

// 1. Centralized Config
const LEVELS = [
  { id: 1, pairs: 2, label: "Beginner", gridClass: "grid-2x2" },
  { id: 2, pairs: 4, label: "Apprentice", gridClass: "grid-4x2" },
  { id: 3, pairs: 6, label: "Master", gridClass: "grid-4x4" },
  { id: 4, pairs: 8, label: "Grandmaster", gridClass: "grid-4x4" },
  { id: 5, pairs: 10, label: "Legend", gridClass: "grid-5x4" },
  { id: 6, pairs: 12, label: "Mythic", gridClass: "grid-6x4" },


];

// Use a fallback mechanism for images to prevent "White Screen of Death"
const ICONS = [
  new URL('./assets/apple.png', import.meta.url).href,
  new URL('./assets/mango.png', import.meta.url).href,
  new URL('./assets/orange.png', import.meta.url).href,
  new URL('./assets/watermelon.png', import.meta.url).href,
  new URL('./assets/banana.png', import.meta.url).href,
  new URL('./assets/grapes.png', import.meta.url).href,
  new URL('./assets/pineapple.png', import.meta.url).href,
  new URL('./assets/strawberry.png', import.meta.url).href,
  new URL('./assets/apple.png', import.meta.url).href,
  new URL('./assets/mango.png', import.meta.url).href,
  new URL('./assets/orange.png', import.meta.url).href,
  new URL('./assets/watermelon.png', import.meta.url).href,
  new URL('./assets/banana.png', import.meta.url).href,
  new URL('./assets/grapes.png', import.meta.url).href,
  new URL('./assets/pineapple.png', import.meta.url).href,
  new URL('./assets/strawberry.png', import.meta.url).href

];

export default function App() {
  // Game Flow State
  const [gameState, setGameState] = useState('START'); 
  const [unlockedLevel, setUnlockedLevel] = useState(1);
  
  // Game Play State
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  
  // UI State
  // no intro target card overlay in this version

  // ---------------------------------------------------------
  // 1. Persistence (LocalStorage)
  // ---------------------------------------------------------
  useEffect(() => {
    const saved = localStorage.getItem("memoir_progress");
    if (saved) setUnlockedLevel(JSON.parse(saved));
  }, []);

  const saveProgress = useCallback((levelId) => {
    if (levelId >= unlockedLevel && levelId < 3) {
      const next = levelId + 1;
      setUnlockedLevel(next);
      localStorage.setItem("memoir_progress", JSON.stringify(next));
    }
  }, [unlockedLevel]);

  // ---------------------------------------------------------
  // 2. The Timer Engine
  // ---------------------------------------------------------
  useEffect(() => {
    let timer;
    if (gameState === 'PLAYING' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'PLAYING') {
      handleGameOver();
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  // ---------------------------------------------------------
  // 3. Game Logic Functions
  // ---------------------------------------------------------
  const initLevel = (level) => {
    soundManager.play('click');
    const pairCount = Math.min(level.pairs, ICONS.length);
    const sessionIcons = ICONS.slice(0, pairCount);
    
    const deck = [...sessionIcons, ...sessionIcons]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({ id: index, value: icon, uniqueKey: Math.random() }));

    setCards(deck);
    setMatched([]);
    setFlipped([]);
    setTimeLeft(30);
    setGameState('PLAYING');
    
    // Save current level to track progress upon win
    sessionStorage.setItem("active_level", level.id);
  };

  const handleCardClick = (index) => {
    if (flipped.length >= 2 || flipped.includes(index) || matched.includes(index)) return;

    soundManager.play('flip');
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first].value === cards[second].value) {
        setTimeout(() => {
          soundManager.play('match');
          setMatched(prev => [...prev, first, second]);
          setFlipped([]);
        }, 600);
      } else {
        setTimeout(() => setFlipped([]), 300); // faster reveal/reset
      }
    }
  };

  const handleGameOver = () => {
    soundManager.play('lose');
    alert("Time Expired!");
    setGameState('LEVELS');
  };

  // Check Win Condition
  useEffect(() => {
    if (cards.length > 0 && matched.length === cards.length) {
      soundManager.play('win');
      const activeId = Number(sessionStorage.getItem("active_level"));
      saveProgress(activeId);
    }
  }, [matched, cards.length, saveProgress]);

  const handleReset = () => {
    soundManager.play('click');
    setUnlockedLevel(1);
    localStorage.removeItem("memoir_progress");
    initLevel(LEVELS[0]);
  };

  // ---------------------------------------------------------
  // 4. Render Logic
  // ---------------------------------------------------------
  return (
    <div className="app-main-container">
      {/* View 1: Hero Screen */}
      {gameState === 'START' && (
        <div className="hero-screen animate-fade">
          <div className="hero-content">
            <h1 className="logo-main">MEMOIR</h1>
            <p className="subtitle">THE ULTIMATE BRAIN CHALLENGE</p>
            <button className="btn-enter" onClick={() => setGameState('LEVELS')}>ENTER GAME</button>
          </div>
        </div>
      )}

      {/* View 2: Level Select */}
      {gameState === 'LEVELS' && (
        <LevelSelector 
          unlockedLevel={unlockedLevel} 
          onSelect={initLevel} 
          onBack={() => setGameState('START')}
          onReset={handleReset}
        />
      )}

      {/* View 3: Gameplay */}
      {gameState === 'PLAYING' && (
        <div className="game-screen">
          <header className="game-header">
            <button className="btn-quit" onClick={() => setGameState('LEVELS')}>QUIT</button>
            <div className="game-stats">
              <span className={`timer-display ${timeLeft < 10 ? 'critical' : ''}`}>
                ⏱ {timeLeft}s
              </span>
              <span className="match-display">
                Matched: {matched.length / 2} / {cards.length / 2}
              </span>
            </div>
          </header>

          <div className={`game-grid ${LEVELS.find(l => l.pairs === cards.length/2)?.gridClass || 'grid-4x4'}`}>
            {cards.map((card, index) => (
              <Card 
                key={card.uniqueKey}
                card={card}
                isFlipped={flipped.includes(index) || matched.includes(index)}
                isMatched={matched.includes(index)}
                onClick={() => handleCardClick(index)}
              />
            ))}
          </div>

          {/* Win Overlay */}
          {matched.length === cards.length && cards.length > 0 && (
            <div className="overlay animate-fade">
              <div className="win-box">
                <h1>VICTORY</h1>
                <button className="btn-enter" onClick={() => setGameState('LEVELS')}>NEXT LEVEL</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}