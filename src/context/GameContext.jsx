import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { SudokuEngine, BLANK } from '../logic/SudokuEngine';

const GameContext = createContext();

const engine = new SudokuEngine();

const initialState = {
  grid: Array(81).fill(BLANK),
  initialGrid: Array(81).fill(BLANK),
  solution: [],
  notes: Array(81).fill([]),
  history: [],
  historyStep: 0,
  status: 'idle', // idle, playing, won
  difficulty: 'Easy',
  selectedCell: null,
  timer: 0,
  isNoteMode: false,
  hasStarted: false, // New state to track if first move made
  isSolving: false,
  solvingIndex: null,
};

const gameReducer = (state, action) => {
  switch (action.type) {
    case 'NEW_GAME':
      const { initial, solution } = engine.generate(action.payload.difficulty);
      return {
        ...initialState,
        grid: [...initial],
        initialGrid: [...initial],
        solution: solution,
        status: 'playing',
        difficulty: action.payload.difficulty,
        hasStarted: false, // Reset start flag
      };

    case 'SELECT_CELL':
      return { ...state, selectedCell: action.payload };

    case 'UPDATE_CELL': {
      const { index, value } = action.payload;
      if (state.initialGrid[index] !== BLANK) return state; // Immutable initial cells

      const newGrid = [...state.grid];
      newGrid[index] = value;

      // Check win condition
      let newStatus = state.status;
      if (!newGrid.includes(BLANK)) {
          const isCorrect = newGrid.every((val, i) => val === state.solution[i]);
          if (isCorrect) newStatus = 'won';
      }

      return { 
          ...state, 
          grid: newGrid, 
          status: newStatus,
          hasStarted: true // Mark game as started on first move
      };
    }

    case 'RESET_GAME':
      return {
        ...state,
        grid: [...state.initialGrid],
        notes: Array(81).fill([]),
        timer: 0,
        hasStarted: false,
        selectedCell: null,
        status: 'playing'
      };

    case 'TOGGLE_NOTE_MODE':
      return { ...state, isNoteMode: !state.isNoteMode };

    case 'ADD_NOTE': {
        const { index, value } = action.payload;
        if (state.initialGrid[index] !== BLANK || state.grid[index] !== BLANK) return state;

        const newNotes = [...state.notes];
        const cellNotes = newNotes[index] ? [...newNotes[index]] : [];
        
        if (cellNotes.includes(value)) {
            newNotes[index] = cellNotes.filter(n => n !== value);
        } else {
            newNotes[index] = [...cellNotes, value];
        }
        return { 
            ...state, 
            notes: newNotes,
            hasStarted: true // Start timer on first note
        };
    }

    case 'TICK_TIMER':
        return { ...state, timer: state.timer + 1 };

    case 'START_SOLVING':
      return { ...state, isSolving: true };

    case 'SOLVE_STEP':
      const newGridStep = [...state.grid];
      newGridStep[action.payload.index] = action.payload.value;
      return { 
        ...state, 
        grid: newGridStep,
        solvingIndex: action.payload.index
      };

    case 'FINISH_SOLVING':
      return { ...state, isSolving: false, solvingIndex: null, status: 'won' };

    default:
      return state;
  }
};

export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Timer Effect
  useEffect(() => {
      let interval;
      if (state.status === 'playing' && state.hasStarted) {
          interval = setInterval(() => {
              dispatch({ type: 'TICK_TIMER' });
          }, 1000);
      }
      return () => clearInterval(interval);
  }, [state.status, state.hasStarted]);

  const newGame = (difficulty = 'Easy') => {
    dispatch({ type: 'NEW_GAME', payload: { difficulty } });
  };

  const selectCell = (index) => {
    dispatch({ type: 'SELECT_CELL', payload: index });
  };

  const updateCell = (index, value) => {
      if (state.isNoteMode) {
          dispatch({ type: 'ADD_NOTE', payload: { index, value } });
      } else {
          dispatch({ type: 'UPDATE_CELL', payload: { index, value } });
      }
  };

  const toggleNoteMode = () => {
      dispatch({ type: 'TOGGLE_NOTE_MODE' });
  };

  const resetGame = () => {
    dispatch({ type: 'RESET_GAME' });
  };

  const solvePuzzle = () => {
    if (state.isSolving || state.status === 'won') return;
    
    dispatch({ type: 'START_SOLVING' });
    const steps = engine.solveWithSteps(state.grid);
    
    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        dispatch({ type: 'SOLVE_STEP', payload: steps[stepIndex] });
        stepIndex++;
      } else {
        clearInterval(interval);
        dispatch({ type: 'FINISH_SOLVING' });
      }
    }, 150); // 150ms delay between steps
  };

  return (
    <GameContext.Provider value={{ ...state, newGame, selectCell, updateCell, toggleNoteMode, resetGame, solvePuzzle }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
