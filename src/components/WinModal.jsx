import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useGame } from '../context/GameContext';

const WinModal = () => {
  const { difficulty, timer, newGame, status } = useGame();

  useEffect(() => {
    if (status === 'won') {
      // Fire confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      
      // Fire more confetti after a delay
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 200);
    }
  }, [status]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getNextDifficulty = () => {
    const levels = ['Easy', 'Medium', 'Hard', 'Extra Hard', 'Legendary'];
    const currentIndex = levels.indexOf(difficulty);
    if (currentIndex < levels.length - 1) {
      return levels[currentIndex + 1];
    }
    return 'Easy'; // Loop back or stay at Legendary
  };

  const handleNextLevel = () => {
    const nextLevel = getNextDifficulty();
    newGame(nextLevel);
  };

  const handlePlayAgain = () => {
    newGame(difficulty);
  };

  if (status !== 'won') return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && handlePlayAgain()}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full text-center"
      >
        {/* Trophy Icon */}
        <div className="text-6xl mb-4">🏆</div>
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Congratulations!
        </h2>
        
        {/* Subtitle */}
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          You completed the <span className="font-semibold text-blue-600 dark:text-blue-400">{difficulty}</span> level!
        </p>
        
        {/* Stats */}
        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-6">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Time</div>
          <div className="text-2xl font-mono font-bold text-gray-800 dark:text-white">
            {formatTime(timer)}
          </div>
        </div>
        
        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handleNextLevel}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105"
          >
            Next Level: {getNextDifficulty()}
          </button>
          <button
            onClick={handlePlayAgain}
            className="w-full py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Play Again
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WinModal;
