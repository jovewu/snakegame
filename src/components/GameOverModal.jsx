import React from 'react';

const GameOverModal = ({ score, onRestart }) => {
    return (
        <div className="modal-overlay">
            <h1 className="game-over-title">GAME OVER</h1>
            <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Final Score: {score}</p>
            <button className="play-again-btn" onClick={onRestart}>
                Play Again
            </button>
        </div>
    );
};

export default GameOverModal;
