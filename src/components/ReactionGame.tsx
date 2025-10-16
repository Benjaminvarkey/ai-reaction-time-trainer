import { useState, useEffect, useCallback } from 'react';

interface ReactionGameProps {
  onReactionTimeRecorded: (time: number) => void;
}

const ReactionGame: React.FC<ReactionGameProps> = ({ onReactionTimeRecorded }) => {
  const [isActive, setIsActive] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [lastReactionTime, setLastReactionTime] = useState<number | null>(null);
  const [gameState, setGameState] = useState<'waiting' | 'ready' | 'active' | 'finished'>('waiting');

  const startGame = useCallback(() => {
    setGameState('ready');
    // Random delay between 1-5 seconds
    const delay = Math.random() * 4000 + 1000;
    setTimeout(() => {
      setIsActive(true);
      setStartTime(Date.now());
      setGameState('active');
    }, delay);
  }, []);

  const handleClick = () => {
    if (!isActive && gameState === 'active') {
      return; // Clicked too early
    }

    if (isActive && startTime) {
      const endTime = Date.now();
      const reactionTime = endTime - startTime;
      setLastReactionTime(reactionTime);
      setIsActive(false);
      setStartTime(null);
      setGameState('finished');
      onReactionTimeRecorded(reactionTime);
    } else if (gameState === 'waiting' || gameState === 'finished') {
      startGame();
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        onClick={handleClick}
        className={`
          w-64 h-64 rounded-lg cursor-pointer transition-colors duration-200
          flex items-center justify-center text-white font-bold
          ${isActive ? 'bg-green-500' : 'bg-blue-500'}
          ${gameState === 'ready' ? 'bg-yellow-500' : ''}
          hover:opacity-90
        `}
      >
        {gameState === 'waiting' && "Click to start"}
        {gameState === 'ready' && "Wait for green..."}
        {gameState === 'active' && "Click now!"}
        {gameState === 'finished' && "Click to try again"}
      </div>
      
      {lastReactionTime && (
        <div className="text-lg">
          Last reaction time: <span className="font-bold">{lastReactionTime}ms</span>
        </div>
      )}
    </div>
  );
};

export default ReactionGame;