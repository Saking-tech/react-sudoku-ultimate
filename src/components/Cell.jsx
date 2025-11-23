import React from 'react';
import { useGame } from '../context/GameContext';
import { motion } from 'framer-motion';

const Cell = ({ index, value, isInitial }) => {
  const { 
    grid, 
    selectedCell, 
    selectCell, 
    updateCell, 
    initialGrid, 
    isNoteMode, 
    notes,
    isSolving,
    solvingIndex
  } = useGame();

  const row = Math.floor(index / 9);
  const col = index % 9;
  const currentValue = grid[index];
  
  // Check if value matches selected cell's value (for highlighting same numbers)
  const selectedValue = selectedCell !== null ? grid[selectedCell] : null;
  const isSameValue = selectedValue !== "" && currentValue === selectedValue && currentValue !== "";

  const isSelected = selectedCell === index;
  const isRelated = selectedCell !== null && (
      Math.floor(selectedCell / 9) === row || 
      selectedCell % 9 === col || 
      (Math.floor(Math.floor(selectedCell / 9) / 3) === Math.floor(row / 3) && 
       Math.floor((selectedCell % 9) / 3) === Math.floor(col / 3))
  );

  const handleClick = () => {
    if (!isSolving) {
      selectCell(index);
    }
  };

  // Styles
  let baseClass = "w-full h-full flex items-center justify-center text-xl sm:text-2xl font-medium cursor-pointer transition-colors duration-100 select-none";
  
  // Backgrounds
  if (solvingIndex === index) baseClass += " bg-yellow-300 dark:bg-yellow-600 animate-pulse";
  else if (isSelected) baseClass += " bg-blue-500 text-white";
  else if (isSameValue) baseClass += " bg-blue-200 dark:bg-blue-800";
  else if (isRelated) baseClass += " bg-blue-50 dark:bg-gray-700";
  else baseClass += " bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100";

  // Text Color
  if (isInitial) baseClass += " font-bold";
  else if (!isInitial && value !== "") baseClass += " text-blue-600 dark:text-blue-400";

  return (
    <motion.div 
      className={baseClass}
      onClick={handleClick}
      whileTap={{ scale: 0.95 }}
    >
      {value !== "" ? value : (
          <div className="grid grid-cols-3 gap-0.5 w-full h-full p-0.5">
              {notes[index] && notes[index].map(n => (
                  <span key={n} className="flex items-center justify-center text-[6px] sm:text-[8px] text-gray-500 leading-none">{n}</span>
              ))}
          </div>
      )}
    </motion.div>
  );
};

export default Cell;
