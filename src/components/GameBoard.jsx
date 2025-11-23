import React, { useEffect } from 'react';
import { useGame } from '../context/GameContext';
import Cell from './Cell';

const GameBoard = () => {
  const { grid, initialGrid, newGame } = useGame();

  useEffect(() => {
      newGame('Easy');
  }, []);

  // Helper to get cells for a specific 3x3 block
  const getBlockCells = (blockIndex) => {
      const startRow = Math.floor(blockIndex / 3) * 3;
      const startCol = (blockIndex % 3) * 3;
      const cells = [];
      for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
              const index = (startRow + r) * 9 + (startCol + c);
              cells.push({ index, value: grid[index], isInitial: initialGrid[index] !== "" });
          }
      }
      return cells;
  };

  return (
    <div className="aspect-square w-full max-w-md mx-auto bg-gray-800 dark:bg-gray-400 border-4 border-gray-800 dark:border-gray-400 rounded-lg overflow-hidden shadow-2xl">
      {/* Outer Grid: 3x3 Blocks */}
      <div className="grid grid-cols-3 grid-rows-3 gap-1 h-full w-full bg-gray-800 dark:bg-gray-400">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((blockIndex) => (
          // Inner Grid: 3x3 Cells
          <div key={blockIndex} className="grid grid-cols-3 grid-rows-3 gap-[1px] bg-gray-300 dark:bg-gray-600">
            {getBlockCells(blockIndex).map((cell) => (
              <Cell 
                key={cell.index} 
                index={cell.index} 
                value={cell.value} 
                isInitial={cell.isInitial} 
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GameBoard;
