import { useState, useCallback, type FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReactionGameProps {
  onReactionTimeRecorded: (time: number) => void;
}

const ReactionGame: FC<ReactionGameProps> = ({ onReactionTimeRecorded }) => {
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

  const getGameStateContent = () => {
    switch (gameState) {
      case 'waiting':
        return "Click to start";
      case 'ready':
        return "Wait for green...";
      case 'active':
        return "Click now!";
      case 'finished':
        return "Click to try again";
    }
  };

  const getBackgroundColor = () => {
    switch (gameState) {
      case 'waiting':
        return 'bg-blue-500 dark:bg-blue-600';
      case 'ready':
        return 'bg-yellow-500 dark:bg-yellow-600';
      case 'active':
        return 'bg-green-500 dark:bg-green-600';
      case 'finished':
        return 'bg-purple-500 dark:bg-purple-600';
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center gap-4"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <motion.div
        onClick={handleClick}
        className={`
          w-72 h-72 rounded-2xl cursor-pointer
          flex items-center justify-center
          text-white font-bold text-xl
          shadow-lg hover:shadow-xl
          transform transition-all duration-200
          ${getBackgroundColor()}
          hover:scale-105
        `}
        whileTap={{ scale: 0.95 }}
        layout
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={gameState}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {getGameStateContent()}
          </motion.span>
        </AnimatePresence>
      </motion.div>
      
      {lastReactionTime && (
        <motion.div
          className="text-lg dark:text-white"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Last reaction time: <span className="font-bold">{lastReactionTime}ms</span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ReactionGame;