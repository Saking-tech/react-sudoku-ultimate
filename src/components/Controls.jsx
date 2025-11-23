import React from 'react';
import { useGame } from '../context/GameContext';
import { FaUndo, FaEraser, FaPencilAlt, FaLightbulb } from 'react-icons/fa';

const Controls = () => {
  const { 
    updateCell, 
    selectedCell, 
    toggleNoteMode, 
    isNoteMode, 
    newGame,
    resetGame,
    difficulty,
    solvePuzzle,
    isSolving,
    status
  } = useGame();

  const handleNumberClick = (num) => {
    if (selectedCell !== null) {
      updateCell(selectedCell, num);
    }
  };

  const handleAction = (action) => {
      if (action === 'erase' && selectedCell !== null) {
          updateCell(selectedCell, "");
      }
  };

  return (
    <div className="flex flex-col gap-6 mt-6 lg:mt-0 w-full">
      
      {/* Action Bar */}
      <div className="flex justify-between px-4 lg:px-0 lg:grid lg:grid-cols-2 lg:gap-4">
        <button 
          className="flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors lg:flex-row lg:p-3 lg:bg-white lg:dark:bg-gray-800 lg:rounded-lg lg:shadow-sm lg:border lg:border-gray-200 lg:dark:border-gray-700"
          onClick={resetGame}
        >
            <div className="p-3 lg:p-2 bg-gray-200 lg:bg-blue-100 rounded-full"><FaUndo /></div>
            <span className="text-xs font-medium lg:text-sm">Reset</span>
        </button>
        <button 
            className={`flex flex-col items-center gap-1 transition-colors lg:flex-row lg:p-3 lg:bg-white lg:dark:bg-gray-800 lg:rounded-lg lg:shadow-sm lg:border lg:border-gray-200 lg:dark:border-gray-700 ${isNoteMode ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
            onClick={toggleNoteMode}
        >
            <div className={`p-3 lg:p-2 rounded-full ${isNoteMode ? 'bg-blue-200' : 'bg-gray-200 lg:bg-blue-100'}`}><FaPencilAlt /></div>
            <span className="text-xs font-medium lg:text-sm">Notes</span>
            <span className="text-[10px] font-bold uppercase lg:hidden">{isNoteMode ? 'ON' : 'OFF'}</span>
        </button>
        <button 
            className="flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors lg:flex-row lg:p-3 lg:bg-white lg:dark:bg-gray-800 lg:rounded-lg lg:shadow-sm lg:border lg:border-gray-200 lg:dark:border-gray-700"
            onClick={() => handleAction('erase')}
        >
            <div className="p-3 lg:p-2 bg-gray-200 lg:bg-blue-100 rounded-full"><FaEraser /></div>
            <span className="text-xs font-medium lg:text-sm">Erase</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors lg:flex-row lg:p-3 lg:bg-white lg:dark:bg-gray-800 lg:rounded-lg lg:shadow-sm lg:border lg:border-gray-200 lg:dark:border-gray-700">
            <div className="p-3 lg:p-2 bg-gray-200 lg:bg-blue-100 rounded-full"><FaLightbulb /></div>
            <span className="text-xs font-medium lg:text-sm">Hint</span>
        </button>
      </div>

      {/* New Sudoku Button */}
      <button
        onClick={() => newGame(difficulty)}
        className="w-full py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white font-semibold rounded-lg shadow-lg hover:from-green-600 hover:to-teal-700 transition-all transform hover:scale-105"
      >
        🎲 New Sudoku
      </button>

      {/* Solve Button */}
      <button
        onClick={solvePuzzle}
        disabled={isSolving || status === 'won'}
        className={`w-full py-3 font-semibold rounded-lg shadow-lg transition-all transform ${
          isSolving || status === 'won'
            ? 'bg-gray-400 dark:bg-gray-600 text-gray-200 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-500 to-pink-600 text-white hover:from-purple-600 hover:to-pink-700 hover:scale-105'
        }`}
      >
        {isSolving ? '⚡ Solving...' : '🤖 Solve Puzzle'}
      </button>

      {/* Numpad and Level Buttons Container */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
        {/* Numpad */}
        <div className="grid grid-cols-9 lg:grid-cols-3 gap-1 lg:gap-2 flex-1">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
            <button
              key={num}
              onClick={() => handleNumberClick(num)}
              className="aspect-[1/1.5] lg:aspect-square text-2xl lg:text-3xl font-semibold text-blue-600 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:bg-blue-50 dark:hover:bg-gray-700 active:scale-95 transition-all"
            >
              {num}
            </button>
          ))}
        </div>

        {/* Level Buttons */}
        <div className="flex flex-wrap lg:flex-col gap-2 lg:w-48">
          <button onClick={() => newGame('Easy')} className="flex-1 min-w-[80px] lg:min-w-0 py-2 lg:py-3 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition-colors font-medium">Easy</button>
          <button onClick={() => newGame('Medium')} className="flex-1 min-w-[80px] lg:min-w-0 py-2 lg:py-3 bg-yellow-500 text-white rounded-lg shadow hover:bg-yellow-600 transition-colors font-medium">Medium</button>
          <button onClick={() => newGame('Hard')} className="flex-1 min-w-[80px] lg:min-w-0 py-2 lg:py-3 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition-colors font-medium">Hard</button>
          <button onClick={() => newGame('Extra Hard')} className="flex-1 min-w-[80px] lg:min-w-0 py-2 lg:py-3 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition-colors font-medium">Extra Hard</button>
          <button onClick={() => newGame('Legendary')} className="flex-1 min-w-[80px] lg:min-w-0 py-2 lg:py-3 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition-colors font-medium">Legendary</button>
        </div>
      </div>
    </div>
  );
};

export default Controls;
