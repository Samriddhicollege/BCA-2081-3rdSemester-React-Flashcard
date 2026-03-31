import React from 'react';

export const Card = ({ card, onClick, isFlipped, isMatched }) => {
  return (
    <div 
      className={`card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
      onClick={() => onClick(card.id)}
    >
      <div className="card-inner">
        {/* FRONT: The hidden side */}
        <div className="card-front">?</div>
        
        {/* BACK: The revealed image */}
        <div className="card-back">
          <img 
            src={card.value} 
            alt="game-icon" 
            className="card-img"
          />
        </div>
      </div>
    </div>
  );
};