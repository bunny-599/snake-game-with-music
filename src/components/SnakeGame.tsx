import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 120;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateFood = useCallback((currentSnake: { x: number, y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = { x: prevSnake[0].x + direction.x, y: prevSnake[0].y + direction.y };

        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        if (head.x === food.x && head.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, SPEED);
    return () => clearInterval(interval);
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw food (glitchy block)
    ctx.fillStyle = Math.random() > 0.9 ? '#00ffff' : '#ff00ff';
    ctx.fillRect(
      food.x * cellSize + 2,
      food.y * cellSize + 2,
      cellSize - 4,
      cellSize - 4
    );

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00ffff' : '#ff00ff';
      
      const offset = isHead && Math.random() > 0.95 ? (Math.random() - 0.5) * 4 : 0;
      const x = segment.x * cellSize + 2 + offset;
      const y = segment.y * cellSize + 2;
      const size = cellSize - 4;
      
      ctx.fillRect(x, y, size, size);
      
      if (isHead) {
        ctx.strokeStyle = '#ffffff';
        ctx.strokeRect(x, y, size, size);
      }
    });
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-black border-4 border-glitch-cyan shadow-[8px_8px_0_var(--color-glitch-magenta)]">
      <div className="flex justify-between w-full font-pixel text-[10px] mb-2">
        <div className="flex flex-col gap-1">
          <span className="text-glitch-magenta uppercase">DATA_SCORE</span>
          <span className="text-glitch-cyan">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-glitch-magenta uppercase">MAX_RECORD</span>
          <span className="text-glitch-cyan">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          className="bg-black border-2 border-glitch-cyan"
        />
        
        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90"
            >
              {gameOver ? (
                <>
                  <h2 className="font-pixel text-xl text-glitch-magenta mb-4 glitch-text">SYSTEM_FAILURE</h2>
                  <p className="font-terminal text-glitch-cyan mb-6">RECOVERY_SCORE: {score}</p>
                  <button
                    onClick={resetGame}
                    className="pixel-button"
                  >
                    REBOOT_CORE
                  </button>
                </>
              ) : (
                <>
                  <h2 className="font-pixel text-xl text-glitch-cyan mb-8 glitch-text">PROCESS_HALTED</h2>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="pixel-button-magenta font-pixel text-[10px] p-4 text-black"
                  >
                    RESUME_SYNC
                  </button>
                  <p className="mt-4 font-terminal text-glitch-magenta text-xs animate-pulse">WAITING_FOR_INPUT...</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-2 font-terminal text-[12px] text-glitch-cyan/60 uppercase">
        <div className="flex items-center gap-2">
          <span className="text-glitch-magenta">[DIR]</span>
          <span>ARROWS</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-glitch-magenta">[PAUSE]</span>
          <span>SPACE</span>
        </div>
      </div>
    </div>
  );
}
