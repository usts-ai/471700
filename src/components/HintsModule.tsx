import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Hint {
  id: string;
  reference: string;
  content: string;
  penalty: number;
  timestamp: Date;
}

interface HintsModuleProps {
  onHintUsed: (penalty: number) => void;
}

const HintsModule: React.FC<HintsModuleProps> = ({ onHintUsed }) => {
  const [reference, setReference] = useState('');
  const [hints, setHints] = useState<Hint[]>([]);
  const [error, setError] = useState('');

  // Données mockées d'indices
  const mockHints: Record<string, { content: string; penalty: number }> = {
    'A1': { content: 'Regardez attentivement le tableau au mur. Il y a un code caché dans les couleurs.', penalty: 60 },
    'A2': { content: 'Le livre rouge contient un indice important. Ouvrez-le à la page 42.', penalty: 90 },
    'A3': { content: 'Les chiffres sur l\'horloge ne sont pas ce qu\'ils semblent être. Additionnez-les.', penalty: 120 },
    'B1': { content: 'Le coffre nécessite une combinaison de 4 chiffres. Cherchez dans les objets autour de vous.', penalty: 150 },
    'B2': { content: 'La clé est cachée dans le pot de fleurs. Mais attention, il y a un piège !', penalty: 180 },
    'C1': { content: 'Le message codé utilise le chiffrement de César avec un décalage de 3.', penalty: 200 },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!reference.trim()) {
      setError('Veuillez saisir une référence');
      return;
    }

    const upperRef = reference.toUpperCase().trim();
    const hintData = mockHints[upperRef];

    if (!hintData) {
      setError('Référence introuvable. Essayez A1, A2, A3, B1, B2 ou C1');
      return;
    }

    // Vérifier si l'indice a déjà été utilisé
    if (hints.some((h) => h.reference === upperRef)) {
      setError('Cet indice a déjà été consulté');
      return;
    }

    const newHint: Hint = {
      id: Date.now().toString(),
      reference: upperRef,
      content: hintData.content,
      penalty: hintData.penalty,
      timestamp: new Date(),
    };

    setHints([...hints, newHint]);
    onHintUsed(hintData.penalty);
    setReference('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 md:p-8 shadow-2xl border border-purple-500/30"
    >
      <h3 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-2">
        💡 Module d'Indices
      </h3>

      {/* Formulaire de saisie */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="Saisissez une référence (ex: A1, B2...)"
            className="flex-1 px-4 py-3 bg-gray-700/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            🔍 Obtenir l'indice
          </motion.button>
        </div>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-red-400 text-sm"
          >
            {error}
          </motion.p>
        )}
      </form>

      {/* Avertissement pénalité */}
      <div className="mb-6 p-4 bg-yellow-600/20 border border-yellow-500/30 rounded-lg">
        <p className="text-yellow-400 text-sm md:text-base">
          ⚠️ <strong>Attention :</strong> Chaque indice consulté ajoutera du temps à votre chronomètre !
        </p>
      </div>

      {/* Historique des indices */}
      <div>
        <h4 className="text-lg font-semibold text-white mb-4">
          📋 Historique des indices ({hints.length})
        </h4>
        <div className="space-y-3 max-h-64 md:max-h-96 overflow-y-auto">
          <AnimatePresence>
            {hints.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Aucun indice consulté pour le moment</p>
            ) : (
              hints.map((hint, index) => (
                <motion.div
                  key={hint.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-700/50 border border-purple-500/20 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-purple-400 font-bold">Référence: {hint.reference}</span>
                    <span className="text-red-400 text-sm font-semibold">
                      +{hint.penalty}s
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm md:text-base mb-2">{hint.content}</p>
                  <p className="text-gray-500 text-xs">
                    Consulté à {hint.timestamp.toLocaleTimeString('fr-FR')}
                  </p>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default HintsModule;
