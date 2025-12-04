import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HomeScreen from './components/HomeScreen';
import Timer from './components/Timer';
import HintsModule from './components/HintsModule';
import './App.css';

type Screen = 'home' | 'game';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [gameStarted, setGameStarted] = useState(false);
  const [penaltySeconds, setPenaltySeconds] = useState(0);

  const handleStartGame = () => {
    setCurrentScreen('game');
    setGameStarted(true);
  };

  const handleHintUsed = (penalty: number) => {
    setPenaltySeconds((prev) => prev + penalty);
  };

  const handleResetTimer = () => {
    setGameStarted(false);
    setPenaltySeconds(0);
    setTimeout(() => {
      setGameStarted(true);
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <AnimatePresence mode="wait">
        {currentScreen === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <HomeScreen onStart={handleStartGame} />
          </motion.div>
        ) : (
          <motion.div
            key="game"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen p-4 md:p-8"
          >
            {/* Header avec bouton retour */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center justify-between"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setCurrentScreen('home');
                  setGameStarted(false);
                  setPenaltySeconds(0);
                }}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg flex items-center gap-2 transition-colors"
              >
                ← Retour
              </motion.button>
              <h2 className="text-xl md:text-2xl font-bold text-white">
                🎮 Partie en cours
              </h2>
              <div className="w-20"></div>
            </motion.div>

            {/* Contenu principal */}
            <div className="max-w-4xl mx-auto">
              <Timer
                isRunning={gameStarted}
                penaltySeconds={penaltySeconds}
                onReset={handleResetTimer}
              />
              <HintsModule onHintUsed={handleHintUsed} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
