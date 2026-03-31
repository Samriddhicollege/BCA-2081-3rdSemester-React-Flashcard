import React from 'react';
import soundManager from '../utils/soundUtils';

const LEVELS = [
  { id: 1, name: "Beginner", pairs: 2, icon: "⭐" },
  { id: 2, name: "Apprentice", pairs: 4, icon: "🌟" },
  { id: 3, name: "Master", pairs: 8, icon: "⚙️" },
    { id: 4, name: "Grandmaster", pairs: 12, icon: "👑" },
    { id: 5, name: "Legend", pairs: 14, icon: "⚔️" },
    { id: 6, name: "Mythic", pairs: 16, icon: "🔱" }

];

const LevelSelector = ({ unlockedLevel, onSelect, onBack, onReset }) => {
  return (
    <div className="level-page-container">
      <h1 className="main-logo">MEMOIR</h1>
      <h3 className="section-title">Level Select</h3>

      {/* 5. List Rendering with Unique Keys */}
      <div className="level-grid">
        {LEVELS.map((level) => {
          const isLocked = level.id > unlockedLevel;
          return (
            <button
              key={level.id}
              disabled={isLocked}
              className={`level-btn-card ${isLocked ? 'locked' : 'unlocked'}`}
              onClick={() => {
                soundManager.play('click');
                onSelect(level);
              }}
            >
              <div className="card-icon">{level.icon}</div>
              <div className="card-info">
                <h4>LEVEL {level.id} {isLocked && "🔒"}</h4>
                <p>{level.name}</p>
                <span>{level.pairs} Pairs</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Back + Reset footer below levels */}
      <div className="navigation-footer">
        <button className="btn-back" onClick={onBack}>Back</button>
        <button className="btn-home" onClick={onReset}>Restart</button>
      </div>
    </div>
  );
};

export default LevelSelector;