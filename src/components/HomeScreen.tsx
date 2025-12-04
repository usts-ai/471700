import React from 'react';
import { motion } from 'framer-motion';

interface HomeScreenProps {
  onStart: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Effet de particules animées en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-500 rounded-full opacity-30"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              x: [null, Math.random() * window.innerWidth],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-2xl w-full text-center"
      >
        {/* Logo/Titre */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              ESCAPE
            </span>
            <span className="text-white"> GAME</span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Image du scénario */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-8 rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop"
            alt="Scénario Escape Game"
            className="w-full h-64 md:h-80 object-cover"
          />
        </motion.div>

        {/* Présentation du scénario */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-black/40 backdrop-blur-md rounded-2xl p-6 md:p-8 mb-8 border border-purple-500/30 shadow-xl"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            🎭 Le Mystère de la Chambre Secrète
          </h2>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-4">
            Vous êtes enfermés dans une pièce mystérieuse. Votre mission : résoudre les énigmes et trouver la clé qui vous permettra de vous échapper.
          </p>
          <p className="text-gray-400 text-sm md:text-base">
            ⏱️ Temps limite : <span className="text-purple-400 font-bold">60 minutes</span>
          </p>
          <p className="text-gray-400 text-sm md:text-base mt-2">
            💡 Des indices sont disponibles, mais attention : chaque indice utilisé ajoutera du temps à votre chronomètre !
          </p>
        </motion.div>

        {/* Bouton Commencer */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xl md:text-2xl font-bold rounded-full shadow-2xl overflow-hidden group"
        >
          <span className="relative z-10">🚀 Commencer la Partie</span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600"
            initial={{ x: '-100%' }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>

        {/* Instructions rapides */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-8 text-gray-400 text-sm"
        >
          <p>💡 Utilisez les indices avec parcimonie</p>
          <p className="mt-1">🔍 Observez bien votre environnement</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HomeScreen;
