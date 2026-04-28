import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  
  const requestRef = useRef<number>(0);
  const lastUpdateTimeRef = useRef<number>(0);
  const directionRef = useRef(direction);

  // Sync directionRef with direction state to prevent multiple rapid key presses
  // from causing the snake to eat itself before the next tick.
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[] = snake) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
    lastUpdateTimeRef.current = performance.now();
  };

  const updateGame = useCallback((time: number) => {
    if (isPaused || gameOver) {
      requestRef.current = requestAnimationFrame(updateGame);
      return;
    }

    const speedMs = Math.max(50, INITIAL_SPEED - Math.floor(score / 5) * 10);
    if (time - lastUpdateTimeRef.current < speedMs) {
      requestRef.current = requestAnimationFrame(updateGame);
      return;
    }

    lastUpdateTimeRef.current = time;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + directionRef.current.x,
        y: head.y + directionRef.current.y,
      };

      // Collision with walls
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      // Collision with self
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Eating food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });

    requestRef.current = requestAnimationFrame(updateGame);
  }, [food, gameOver, isPaused, score, highScore, generateFood]);

  const [headerNode, setHeaderNode] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setHeaderNode(document.getElementById('score-portal'));
  }, []);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updateGame);
    return () => cancelAnimationFrame(requestRef.current);
  }, [updateGame]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' || e.key === 'Enter') {
        if (gameOver) {
          resetGame();
        } else {
          setIsPaused(!isPaused);
        }
        return;
      }

      if (!isPaused && !gameOver) {
        const currentDir = directionRef.current;
        switch (e.key) {
          case 'ArrowUp':
          case 'w':
          case 'W':
            if (currentDir.y === 0) setDirection({ x: 0, y: -1 });
            break;
          case 'ArrowDown':
          case 's':
          case 'S':
            if (currentDir.y === 0) setDirection({ x: 0, y: 1 });
            break;
          case 'ArrowLeft':
          case 'a':
          case 'A':
            if (currentDir.x === 0) setDirection({ x: -1, y: 0 });
            break;
          case 'ArrowRight':
          case 'd':
          case 'D':
            if (currentDir.x === 0) setDirection({ x: 1, y: 0 });
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, gameOver]);

  const scoreElements = (
    <div className="flex gap-8 md:gap-12 items-center">
      <div className="text-center">
        <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Current Score</p>
        <p className="text-3xl font-mono font-bold text-pink-500">{score.toString().padStart(5, '0')}</p>
      </div>
      <div className="text-center">
        <p className="text-[10px] text-zinc-500 uppercase tracking-widest">High Score</p>
        <p className="text-3xl font-mono font-bold text-zinc-300">{highScore.toString().padStart(5, '0')}</p>
      </div>
    </div>
  );

  return (
    <div className="w-full flex flex-col items-center justify-center font-sans">
      {headerNode ? createPortal(scoreElements, headerNode) : <div className="mb-8">{scoreElements}</div>}
      
      <div 
        className="relative bg-zinc-950 border-2 border-cyan-500/40 shadow-[0_0_40px_rgba(6,182,212,0.15)] overflow-hidden"
        style={{ width: '440px', height: '440px' }}
      >
        {/* Grid lines styling */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#06b6d4 1px, transparent 1px)`,
            backgroundSize: `${440 / GRID_SIZE}px ${440 / GRID_SIZE}px`
          }}
        />

        <div className="relative w-full h-full z-10">
          {snake.map((segment, index) => (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className="absolute bg-cyan-400 border border-cyan-500"
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${(segment.x * 100) / GRID_SIZE}%`,
                top: `${(segment.y * 100) / GRID_SIZE}%`,
                boxShadow: index === 0 ? '0 0 10px #22d3ee' : 'none',
                opacity: 1 - (index / snake.length) * 0.5,
              }}
            />
          ))}
          <div
            className="absolute bg-pink-500 rounded-sm shadow-[0_0_15px_#ec4899] border border-pink-400 animate-pulse"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x * 100) / GRID_SIZE}%`,
              top: `${(food.y * 100) / GRID_SIZE}%`,
            }}
          />
        </div>

        {/* Decorative Graphic Element */}
        <div className="absolute bottom-4 right-4 pointer-events-none opacity-50 z-10">
          <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest italic">Arena.01_Beta</p>
        </div>

        {(isPaused || gameOver) && (
          <div className="absolute inset-0 z-20 bg-zinc-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            {gameOver ? (
              <>
                <h2 className="text-4xl font-black italic tracking-tighter text-pink-500 uppercase mb-2">GAME OVER</h2>
                <p className="text-zinc-400 mb-6 font-mono">Final Score: {score}</p>
                <button 
                  onClick={resetGame}
                  className="flex items-center gap-2 bg-transparent border-2 border-cyan-500 text-cyan-400 px-6 py-3 rounded uppercase font-bold tracking-widest hover:bg-cyan-500 hover:text-black transition-colors"
                >
                  <RotateCcw size={18} /> Restart System
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center mb-6 hover:scale-105 transition-transform shadow-lg"
                >
                  <Play size={28} className="translate-x-[2px]" />
                </button>
                <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest">
                  WASD to Move<br/>SPACE to Pause
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
