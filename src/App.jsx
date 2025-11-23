import React from 'react';
import { GameProvider } from './context/GameContext';
import { AuthProvider } from './context/AuthContext';
import GameBoard from './components/GameBoard';
import Controls from './components/Controls';
import Header from './components/Header';
import WinModal from './components/WinModal';
import AuthModal from './components/AuthModal';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <GameProvider>
        <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 flex flex-col items-center py-8">
          <Header />
          <main className="w-full px-4 flex flex-col lg:flex-row lg:justify-center lg:items-start lg:gap-12 max-w-7xl">
            <div className="w-full max-w-md lg:max-w-xl">
              <GameBoard />
            </div>
            <div className="w-full max-w-md lg:max-w-sm">
              <Controls />
            </div>
          </main>
          <WinModal />
          <AuthModal />
        </div>
      </GameProvider>
    </AuthProvider>
  );
}

export default App;
