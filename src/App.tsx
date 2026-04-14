import React from 'react';
import { useSnakeLogic } from './hooks/useSnakeLogic';
import SnakeCanvas from './components/SnakeCanvas';
import HUD from './components/HUD';
import './App.css';

const App: React.FC = () => {
  const {
    snake,
    food,
    score,
    highScore,
    isGameOver,
    isPaused,
    setIsPaused,
    resetGame,
    GRID_SIZE,
  } = useSnakeLogic();

  return (
    <div className="game-container">
      <HUD
        score={score}
        highScore={highScore}
        isGameOver={isGameOver}
        isPaused={isPaused}
        onReset={resetGame}
        onTogglePause={() => setIsPaused((p) => !p)}
      />

      <div className="canvas-wrapper">
        <SnakeCanvas
          snake={snake}
          food={food}
          gridSize={GRID_SIZE}
        />
      </div>

      <div className="controls-hint">
        ARROWS or WASD to move • SPACE to pause
      </div>
    </div>
  );
};

export default App;
