import React from 'react';
import { Trophy, Play, Pause, RotateCcw } from 'lucide-react';

interface HUDProps {
  score: number;
  highScore: number;
  isGameOver: boolean;
  isPaused: boolean;
  onReset: () => void;
  onTogglePause: () => void;
}

const HUD: React.FC<HUDProps> = ({
  score,
  highScore,
  isGameOver,
  isPaused,
  onReset,
  onTogglePause,
}) => {
  return (
    <div className="hud-container">
      <div className="stats">
        <div className="stat-item">
          <span className="label">SCORE</span>
          <span className="value cyan">{score}</span>
        </div>
        <div className="stat-item">
          <Trophy className="icon pink" size={20} />
          <span className="value pink">{highScore}</span>
        </div>
      </div>

      {(isGameOver || isPaused) && (
        <div className="overlay">
          <div className="overlay-content">
            {isGameOver ? (
              <>
                <h1 className="glitch" data-text="GAME OVER">GAME OVER</h1>
                <p>Final Score: {score}</p>
                <button className="neon-button" onClick={onReset}>
                  <RotateCcw size={20} /> TRY AGAIN
                </button>
              </>
            ) : (
              <>
                <h1>PAUSED</h1>
                <button className="neon-button" onClick={onTogglePause}>
                  <Play size={20} /> RESUME
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {!isGameOver && !isPaused && (
        <button className="pause-btn" onClick={onTogglePause}>
          <Pause size={24} />
        </button>
      )}
    </div>
  );
};

export default HUD;
