import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../state/gameStore'

export default function Scoreboard() {
  const { showScoreboard, player, bots, ctScore, tScore, team } = useGameStore()
  
  if (!showScoreboard) return null
  
  const ctPlayers = bots.filter(b => b.team === 'ct')
  const tPlayers = bots.filter(b => b.team === 't')
  
  if (team === 'ct') {
    ctPlayers.unshift({ id: 'player', name: 'You', health: player.health, kills: player.kills, deaths: player.deaths })
  } else {
    tPlayers.unshift({ id: 'player', name: 'You', health: player.health, kills: player.kills, deaths: player.deaths })
  }
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="absolute top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
      >
        <div className="bg-gray-900/95 rounded-xl overflow-hidden border border-gray-700 min-w-[600px]">
          <div className="grid grid-cols-2">
            <div className="bg-blue-900/50 p-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-blue-400 font-bold text-lg">Counter-Terrorists</h3>
                <span className="text-blue-400 font-bold text-2xl">{ctScore}</span>
              </div>
              
              <div className="space-y-2">
                {ctPlayers.map((p) => (
                  <div
                    key={p.id}
                    className={`flex justify-between items-center p-2 rounded ${
                      p.id === 'player' ? 'bg-blue-800/50' : 'bg-blue-900/30'
                    }`}
                  >
                    <span className={`${p.health <= 0 ? 'text-gray-500 line-through' : 'text-white'}`}>
                      {p.name}
                    </span>
                    <div className="flex gap-4 text-sm">
                      <span className="text-green-400">{p.kills || 0}</span>
                      <span className="text-red-400">{p.deaths || 0}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-red-900/50 p-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-red-400 font-bold text-lg">Terrorists</h3>
                <span className="text-red-400 font-bold text-2xl">{tScore}</span>
              </div>
              
              <div className="space-y-2">
                {tPlayers.map((p) => (
                  <div
                    key={p.id}
                    className={`flex justify-between items-center p-2 rounded ${
                      p.id === 'player' ? 'bg-red-800/50' : 'bg-red-900/30'
                    }`}
                  >
                    <span className={`${p.health <= 0 ? 'text-gray-500 line-through' : 'text-white'}`}>
                      {p.name}
                    </span>
                    <div className="flex gap-4 text-sm">
                      <span className="text-green-400">{p.kills || 0}</span>
                      <span className="text-red-400">{p.deaths || 0}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
