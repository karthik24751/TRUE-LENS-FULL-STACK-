import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Star, Trophy, Zap, X, Play, CheckCircle, AlertTriangle } from 'lucide-react';

const AwarenessZoneModule = ({ isActive, onClose }) => {
  const [currentGame, setCurrentGame] = useState('spot-fake');
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [streak, setStreak] = useState(0);

  const games = [
    { id: 'spot-fake', name: 'Spot the Fake', icon: '🔍', difficulty: 'Easy' },
    { id: 'voice-clone', name: 'Voice Clone Quiz', icon: '🎤', difficulty: 'Medium' },
    { id: 'deepfake-hunt', name: 'Deepfake Hunter', icon: '🎯', difficulty: 'Hard' }
  ];

  const mockQuestions = [
    {
      id: 1,
      type: 'image',
      question: 'Which image is AI-generated?',
      options: ['Image A', 'Image B'],
      correct: 1,
      explanation: 'Image B shows unnatural lighting patterns typical of AI generation.'
    },
    {
      id: 2,
      type: 'audio',
      question: 'Which voice clip is cloned?',
      options: ['Clip A', 'Clip B'],
      correct: 0,
      explanation: 'Clip A has artificial formant transitions indicating voice cloning.'
    }
  ];

  const startGame = () => {
    setGameActive(true);
    setCurrentQuestion(mockQuestions[Math.floor(Math.random() * mockQuestions.length)]);
    setShowResult(false);
  };

  const answerQuestion = (answer) => {
    const correct = answer === currentQuestion.correct;
    if (correct) {
      setScore(prev => prev + 100);
      setXp(prev => prev + 50);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
    setShowResult({ correct, answer });
    
    setTimeout(() => {
      setGameActive(false);
      setShowResult(false);
    }, 3000);
  };

  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-900 via-pink-900 to-slate-900 rounded-3xl p-8 max-w-5xl w-full mx-auto shadow-2xl border border-pink-500/30 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          onClick={onClose}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 z-10"
        >
          <X className="h-6 w-6 text-white" />
        </motion.button>

        <div className="relative z-10">
          <motion.div className="text-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-pink-500/50"
            >
              <Gamepad2 className="h-10 w-10 text-white" />
            </motion.div>
            
            <h2 className="text-4xl font-bold text-white mb-2">Gamified Awareness Zone</h2>
            <p className="text-pink-300 text-lg">Interactive learning through games and challenges</p>
          </motion.div>

          {/* Stats Bar */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Score', value: score, icon: Star, color: 'text-yellow-400' },
              { label: 'Level', value: level, icon: Trophy, color: 'text-blue-400' },
              { label: 'XP', value: xp, icon: Zap, color: 'text-green-400' },
              { label: 'Streak', value: streak, icon: CheckCircle, color: 'text-pink-400' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="backdrop-blur-xl bg-white/10 border border-pink-500/30 rounded-xl p-4 text-center"
              >
                <stat.icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-gray-300 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {!gameActive ? (
            /* Game Selection */
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white text-center mb-6">Choose Your Challenge</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {games.map((game, index) => (
                  <motion.div
                    key={game.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    onClick={() => setCurrentGame(game.id)}
                    className={`backdrop-blur-xl border-2 rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                      currentGame === game.id 
                        ? 'border-pink-500 bg-pink-500/20' 
                        : 'border-white/20 bg-white/10 hover:border-pink-400'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-4xl mb-3">{game.icon}</div>
                      <h4 className="text-white font-bold text-lg mb-2">{game.name}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        game.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                        game.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {game.difficulty}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="px-8 py-4 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 rounded-2xl text-white font-bold text-lg shadow-2xl shadow-pink-500/25 transition-all duration-300 flex items-center mx-auto"
                >
                  <Play className="h-6 w-6 mr-2" />
                  Start Game
                </motion.button>
              </div>
            </div>
          ) : (
            /* Active Game */
            <AnimatePresence>
              {currentQuestion && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="backdrop-blur-xl bg-white/10 border border-pink-500/30 rounded-2xl p-8"
                >
                  <h3 className="text-2xl font-bold text-white mb-6 text-center">
                    {currentQuestion.question}
                  </h3>

                  <div className="grid grid-cols-2 gap-6 mb-6">
                    {currentQuestion.options.map((option, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => answerQuestion(index)}
                        disabled={showResult}
                        className="p-6 bg-gradient-to-br from-gray-700 to-gray-800 hover:from-pink-600 hover:to-rose-600 rounded-xl text-white font-medium transition-all duration-300 disabled:opacity-50"
                      >
                        {option}
                      </motion.button>
                    ))}
                  </div>

                  {showResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-6 rounded-xl border-2 ${
                        showResult.correct 
                          ? 'border-green-500 bg-green-500/20' 
                          : 'border-red-500 bg-red-500/20'
                      }`}
                    >
                      <div className="flex items-center mb-3">
                        {showResult.correct ? (
                          <CheckCircle className="h-6 w-6 text-green-400 mr-2" />
                        ) : (
                          <AlertTriangle className="h-6 w-6 text-red-400 mr-2" />
                        )}
                        <span className="text-white font-bold">
                          {showResult.correct ? 'Correct!' : 'Incorrect!'}
                        </span>
                      </div>
                      <p className="text-gray-300">{currentQuestion.explanation}</p>
                      
                      {showResult.correct && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="mt-4 flex items-center justify-center"
                        >
                          <div className="text-yellow-400 text-2xl">+100 XP! 🎉</div>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AwarenessZoneModule;
