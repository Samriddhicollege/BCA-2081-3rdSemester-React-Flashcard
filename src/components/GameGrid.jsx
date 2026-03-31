import React from 'react';
import { Card } from './Card';

/**
 * 1. Component Architecture: 
 * This is the 'Container' component that sits between App and UI Components.
 */
const GameGrid = ({ cards, flipped, matched, onCardClick, gridClass }) => {
  
  // 10. Basic Validation: If for some reason cards are empty, show a fallback
  if (!cards || cards.length === 0) {
    return <div className="no-data">Loading game board...</div>;
  }

  return (
    <div className={`game-grid-container animate-fade ${gridClass}`}>
      {/* 5. List Rendering: Transforming the data array into UI elements */}
      {cards.map((card, index) => (
        <Card
          key={card.id} // Unique Key for React reconciliation
          card={card}
          /* 9. Conditional Rendering: logic passed down to child */
          isFlipped={flipped.includes(index) || matched.includes(index)}
          /* 4. Prop Function: Passing the click handler down */
          onClick={() => onCardClick(index)}
        />
      ))}
    </div>
  );
};

export default GameGrid;