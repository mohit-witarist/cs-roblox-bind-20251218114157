import { useState } from 'react'
import FPSScene from './scenes/FPSScene'
import Menu from './ui/Menu'
import HUD from './ui/HUD'
import BuyMenu from './ui/BuyMenu'
import Scoreboard from './ui/Scoreboard'
import KillFeed from './ui/KillFeed'
import { useGameStore } from './state/gameStore'

function App() {
  const { gameState, isPointerLocked } = useGameStore()

  return (
    <div className="w-full h-full relative">
      {gameState === 'menu' && <Menu />}
      {gameState === 'playing' && (
        <>
          <FPSScene />
          <HUD />
          <KillFeed />
          <BuyMenu />
          <Scoreboard />
          {!isPointerLocked && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-50">
              <p className="text-white text-xl">Click to play</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default App
