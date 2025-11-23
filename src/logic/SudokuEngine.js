/**
 * SudokuEngine.js
 * Core logic for generating, solving, and validating Sudoku grids.
 */

export const BLANK = "";

export class SudokuEngine {
  constructor() {
    this.iterations = 0;
  }

  /**
   * Validates a specific cell against Sudoku constraints.
   * @param {Array} grid - 1D array of 81 elements
   * @param {number} index - Index of the cell to check
   * @returns {boolean} - True if valid
   */
  isValid(grid, index) {
    const value = grid[index];
    if (value === BLANK) return true;

    const row = Math.floor(index / 9);
    const col = index % 9;
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;

    // Check Row
    for (let c = 0; c < 9; c++) {
      if (c !== col && grid[row * 9 + c] === value) return false;
    }

    // Check Column
    for (let r = 0; r < 9; r++) {
      if (r !== row && grid[r * 9 + col] === value) return false;
    }

    // Check 3x3 Square
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const idx = (startRow + r) * 9 + (startCol + c);
        if (idx !== index && grid[idx] === value) return false;
      }
    }

    return true;
  }

  /**
   * Solves the grid using backtracking.
   * @param {Array} grid - 1D array of 81 elements
   * @returns {Array|null} - Solved grid or null if unsolvable
   */
  solve(grid) {
    const solution = [...grid];
    if (this._solveHelper(solution)) {
      return solution;
    }
    return null;
  }

  /**
   * Solves the grid and returns steps for animation.
   * @param {Array} grid - 1D array of 81 elements
   * @returns {Array} - Array of steps [{index, value}]
   */
  solveWithSteps(grid) {
    const steps = [];
    const solution = [...grid];
    this._solveWithStepsHelper(solution, steps);
    return steps;
  }

  _solveWithStepsHelper(grid, steps) {
    let emptyIndex = grid.indexOf(BLANK);
    if (emptyIndex === -1) return true; // Solved

    for (let num = 1; num <= 9; num++) {
      grid[emptyIndex] = num;
      steps.push({ index: emptyIndex, value: num });
      
      if (this.isValid(grid, emptyIndex)) {
        if (this._solveWithStepsHelper(grid, steps)) return true;
      }
      
      // Backtrack - remove this step
      grid[emptyIndex] = BLANK;
      steps.pop();
    }
    return false;
  }

  _solveHelper(grid) {
    let emptyIndex = grid.indexOf(BLANK);
    if (emptyIndex === -1) return true; // Solved

    for (let num = 1; num <= 9; num++) {
      grid[emptyIndex] = num;
      if (this.isValid(grid, emptyIndex)) {
        if (this._solveHelper(grid)) return true;
      }
      grid[emptyIndex] = BLANK; // Backtrack
    }
    return false;
  }

  /**
   * Generates a new puzzle.
   * @param {string} difficulty - 'Easy', 'Medium', 'Hard', 'Expert'
   * @returns {Array} - 1D array of 81 elements
   */
  generate(difficulty = 'Easy') {
    // 1. Create a full valid grid
    const grid = Array(81).fill(BLANK);
    
    // Randomly fill diagonal 3x3 boxes (independent of each other)
    this._fillDiagonalBoxes(grid);
    
    // Solve to get a complete grid
    this._solveHelper(grid);

    // 2. Remove numbers based on difficulty
    const attempts = this._getAttemptsForDifficulty(difficulty);
    const puzzle = [...grid];
    this._removeNumbers(puzzle, attempts);

    return {
        initial: puzzle,
        solution: grid
    };
  }

  _fillDiagonalBoxes(grid) {
    for (let i = 0; i < 9; i += 4) {
        this._fillBox(grid, i * 3, i * 3);
    }
  }

  _fillBox(grid, startRow, startCol) {
    let num;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            do {
                num = Math.floor(Math.random() * 9) + 1;
            } while (!this._isSafeInBox(grid, startRow, startCol, num));
            grid[(startRow + i) * 9 + (startCol + j)] = num;
        }
    }
  }

  _isSafeInBox(grid, startRow, startCol, num) {
      for(let r=0; r<3; r++){
          for(let c=0; c<3; c++){
              if(grid[(startRow + r) * 9 + (startCol + c)] === num) return false;
          }
      }
      return true;
  }

  _getAttemptsForDifficulty(difficulty) {
      switch(difficulty) {
          case 'Easy': return 30; // Remove fewer
          case 'Medium': return 45;
          case 'Hard': return 55;
          case 'Extra Hard': return 58;
          case 'Legendary': return 62;
          default: return 40;
      }
  }

  _removeNumbers(grid, attempts) {
      let count = attempts;
      while (count > 0) {
          let cellId = Math.floor(Math.random() * 81);
          while (grid[cellId] === BLANK) {
              cellId = Math.floor(Math.random() * 81);
          }
          
          let backup = grid[cellId];
          grid[cellId] = BLANK;

          // Optional: Check if unique solution exists (skipped for speed in basic version)
          // A robust generator would check uniqueness here.
          
          count--;
      }
  }
}
