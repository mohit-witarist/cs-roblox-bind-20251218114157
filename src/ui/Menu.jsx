import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../state/gameStore'

export default function Menu() {
  const { setGameMode, setDifficulty, setTeam, startGame, gameMode, difficulty, team } = useGameStore()
  const [showSettings, setShowSettings] = useState(false)
  
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-red-500 rounded-full blur-3xl" />
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center"
      >
        <h1 className="text-6xl font-bold text-white mb-2 tracking-wider">
          BLOCK<span className="text-yellow-500">STRIKE</span>
        </h1>
        <p className="text-gray-400 mb-12">Client-Side FPS Experience</p>
        
        {!showSettings ? (
          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSettings(true)}
              className="block w-64 mx-auto py-4 px-8 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold rounded-lg shadow-lg hover:shadow-yellow-500/25 transition-shadow"
            >
              PLAY GAME
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="block w-64 mx-auto py-4 px-8 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-600 transition-colors"
            >
              CONTROLS
            </motion.button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-xl border border-gray-700 w-96"
          >
            <h2 className="text-2xl font-bold text-white mb-6">GAME SETTINGS</h2>
            
            <div className="mb-6">
              <label className="block text-gray-400 mb-2 text-left">Select Team</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setTeam('ct')}
                  className={`py-3 rounded-lg font-bold transition-all ${
                    team === 'ct'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
                >
                  CT
                </button>
                <button
                  onClick={() => setTeam('t')}
                  className={`py-3 rounded-lg font-bold transition-all ${
                    team === 't'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
                >
                  Terrorist
                </button>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-400 mb-2 text-left">Game Mode</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setGameMode('deathmatch')}
                  className={`py-3 rounded-lg font-bold transition-all ${
                    gameMode === 'deathmatch'
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
                >
                  Deathmatch
                </button>
                <button
                  onClick={() => setGameMode('defuse')}
                  className={`py-3 rounded-lg font-bold transition-all ${
                    gameMode === 'defuse'
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
                >
                  Defuse
                </button>
              </div>
            </div>
            
            <div className="mb-8">
              <label className="block text-gray-400 mb-2 text-left">Bot Difficulty</label>
              <div className="grid grid-cols-3 gap-2">
                {['easy', 'normal', 'hard'].map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setDifficulty(diff)}
                    className={`py-3 rounded-lg font-bold capitalize transition-all ${
                      difficulty === diff
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 py-3 bg-gray-700 text-white rounded-lg font-bold hover:bg-gray-600 transition-colors"
              >
                Back
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={startGame}
                className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-black rounded-lg font-bold shadow-lg hover:shadow-green-500/25 transition-shadow"
              >
                START
              </motion.button>
            </div>
          </motion.div>
        )}
        
        <div className="mt-12 text-gray-500 text-sm">
          <p>WASD - Move | Mouse - Look | Click - Shoot</p>
          <p>R - Reload | B - Buy Menu | Tab - Scoreboard</p>
        </div>
      </motion.div>
    </div>
  )
}
