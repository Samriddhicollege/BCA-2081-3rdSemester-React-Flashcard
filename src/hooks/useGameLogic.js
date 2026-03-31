import { useState, useEffect } from 'react';

export const useGameLogic = () => {
  // 2. State Management (Display & Data)
  const [gameState, setGameState] = useState('START'); 
  const [unlockedLevel, setUnlockedLevel] = useState(1);
  const [bestScore, setBestScore] = useState(0);

  // 6 & 7. LocalStorage + useEffect (MANDATORY)
  useEffect(() => {
    const savedLevel = localStorage.getItem("memory-game-unlocked");
    const savedScore = localStorage.getItem("memory-game-score");
    if (savedLevel) setUnlockedLevel(JSON.parse(savedLevel));
    if (savedScore) setBestScore(JSON.parse(savedScore));
  }, []);

  const updateProgress = (levelId) => {
    if (levelId >= unlockedLevel) {
      const nextLevel = levelId + 1;
      setUnlockedLevel(nextLevel);
      localStorage.setItem("memory-game-unlocked", JSON.stringify(nextLevel));
    }
  };

  return { gameState, setGameState, unlockedLevel, updateProgress, bestScore };
};