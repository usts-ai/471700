import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TimerProps {
  isRunning: boolean;
  penaltySeconds: number;
  onReset: () => void;
}

const Timer: React.FC<TimerProps> = ({ isRunning, penaltySeconds, onReset }) => {
  const [totalSeconds, setTotalSeconds] = useState(3600); // 60 minutes en secondes
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isRunning]);

  useEffect(() => {
    if (penaltySeconds > 0) {
      setTotalSeconds((prev) => prev + penaltySeconds);
    }
  }, [penaltySeconds]);

  const remainingSeconds = totalSeconds - elapsedSeconds;
  const isWarning = remainingSeconds < 300; // Moins de 5 minutes
  const isCritical = remainingSeconds < 60; // Moins d'une minute

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const percentage = (remainingSeconds / totalSeconds) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 md:p-8 shadow-2xl border border-purple-500/30 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
          ⏱️ Chronomètre
        </h3>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onReset}
          className="px-4 py-2 bg-red-600/80 hover:bg-red-600 text-white rounded-lg text-sm font-semibold transition-colors"
        >
          🔄 Réinitialiser
        </motion.button>
      </div>

      {/* Barre de progression */}
      <div className="mb-4 h-3 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            isCritical
              ? 'bg-gradient-to-r from-red-600 to-red-400'
              : isWarning
              ? 'bg-gradient-to-r from-orange-500 to-yellow-500'
              : 'bg-gradient-to-r from-green-500 to-emerald-400'
          }`}
          initial={{ width: '100%' }}
          animate={{ width: `${Math.max(0, percentage)}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Affichage du temps */}
      <div className="text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={remainingSeconds}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`text-5xl md:text-7xl font-bold font-mono ${
              isCritical
                ? 'text-red-400 animate-pulse'
                : isWarning
                ? 'text-orange-400'
                : 'text-green-400'
            } drop-shadow-lg`}
          >
            {formatTime(Math.max(0, remainingSeconds))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-4 text-sm md:text-base text-gray-400">
          <div className="flex items-center gap-2">
            <span className="text-green-400">✓</span>
            <span>Temps écoulé : {formatTime(elapsedSeconds)}</span>
          </div>
          {penaltySeconds > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-red-400"
            >
              <span>⚠️</span>
              <span>Pénalités : +{penaltySeconds}s</span>
            </motion.div>
          )}
        </div>

        {remainingSeconds <= 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 p-4 bg-red-600/20 border border-red-500 rounded-lg"
          >
            <p className="text-red-400 font-bold text-lg">⏰ Temps écoulé !</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Timer;
