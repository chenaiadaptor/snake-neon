import React, { useRef, useEffect } from 'react';
import { Point } from '../hooks/useSnakeLogic';

interface SnakeCanvasProps {
  snake: Point[];
  food: Point;
  gridSize: number;
}

const SnakeCanvas: React.FC<SnakeCanvasProps> = ({ snake, food, gridSize }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    const cellSize = size / gridSize;

    // Clear canvas
    ctx.clearRect(0, 0, size, size);

    // Draw grid lines (optional for subtle effect)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1;
    for (let i = 0; i <= gridSize; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(size, i * cellSize);
      ctx.stroke();
    }

    // Draw Food
    ctx.fillStyle = '#ff00ff'; // Neon Pink
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2.5,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw Snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00ffff' : '#00cccc'; // Cyan head, darker body
      ctx.shadowBlur = isHead ? 20 : 10;
      ctx.shadowColor = '#00ffff';

      const padding = 2;
      const x = segment.x * cellSize + padding;
      const y = segment.y * cellSize + padding;
      const r = cellSize - padding * 2;

      // Draw rounded rectangle for snake segments
      ctx.beginPath();
      ctx.roundRect(x, y, r, r, 5);
      ctx.fill();
    });
    ctx.shadowBlur = 0;
  }, [snake, food, gridSize]);

  return (
    <canvas
      ref={canvasRef}
      width={500}
      height={500}
      style={{
        maxWidth: '100%',
        maxHeight: '100%',
        boxShadow: '0 0 40px rgba(0, 255, 255, 0.2)',
        border: '2px solid #00ffff',
        borderRadius: '8px',
      }}
    />
  );
};

export default SnakeCanvas;
