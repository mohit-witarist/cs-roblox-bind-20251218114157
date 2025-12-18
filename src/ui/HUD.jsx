import { useEffect } from 'react'
import { useGameStore } from '../state/gameStore'

export default function HUD() {
  const { player, weapons, roundTime, roundPhase, buyTimeLeft, ctScore, tScore, round, team, updateRoundTime } = useGameStore()
  
  const weapon = weapons[player.currentWeapon]
  
  useEffect(() => {
    const interval = setInterval(() => {
      updateRoundTime(1)
    }, 1000)
    
    return () => clearInterval(interval)
  }, [updateRoundTime])
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }
  
  return (
    <div className="absolute inset-0 pointer-events-none select-none">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-4">
        <div className="bg-blue-900/80 px-4 py-2 rounded-lg">
          <span className="text-blue-400 font-bold text-2xl">{ctScore}</span>
        </div>
        
        <div className="bg-gray-900/80 px-6 py-2 rounded-lg text-center">
          <div className="text-white font-mono text-2xl">
            {roundPhase === 'buy' ? formatTime(buyTimeLeft) : formatTime(roundTime)}
          </div>
          <div className="text-gray-400 text-xs">
            {roundPhase === 'buy' ? 'BUY PHASE' : `ROUND ${round}`}
          </div>
        </div>
        
        <div className="bg-red-900/80 px-4 py-2 rounded-lg">
          <span className="text-red-400 font-bold text-2xl">{tScore}</span>
        </div>
      </div>
      
      <div className="absolute bottom-4 left-4 flex items-end gap-4">
        <div className="bg-gray-900/80 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
              <span className="text-white text-xs">+</span>
            </div>
            <div className="w-32 h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all"
                style={{ width: `${player.health}%` }}
              />
            </div>
            <span className="text-white font-bold w-8">{player.health}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white text-xs">🛡</span>
            </div>
            <div className="w-32 h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all"
                style={{ width: `${player.armor}%` }}
              />
            </div>
            <span className="text-white font-bold w-8">{player.armor}</span>
          </div>
        </div>
        
        <div className="bg-yellow-900/80 px-4 py-2 rounded-lg">
          <span className="text-yellow-400 font-bold">${player.money}</span>
        </div>
      </div>
      
      <div className="absolute bottom-4 right-4 bg-gray-900/80 p-4 rounded-lg">
        <div className="text-gray-400 text-sm mb-1">{weapon.name}</div>
        <div className="flex items-center gap-2">
          <span className="text-white font-bold text-3xl">{player.ammo[player.currentWeapon]}</span>
          <span className="text-gray-500">/</span>
          <span className="text-gray-400">{player.reserveAmmo[player.currentWeapon]}</span>
        </div>
      </div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-8 h-8">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-2 bg-white/80" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-2 bg-white/80" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-0.5 bg-white/80" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-0.5 bg-white/80" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-red-500" />
        </div>
      </div>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {player.weapons.map((w, i) => (
          <div
            key={w}
            className={`px-3 py-1 rounded text-sm ${
              w === player.currentWeapon
                ? 'bg-yellow-500 text-black font-bold'
                : 'bg-gray-700 text-gray-400'
            }`}
          >
            {i + 1}. {weapons[w].name}
          </div>
        ))}
      </div>
    </div>
  )
}
