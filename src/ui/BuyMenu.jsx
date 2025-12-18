import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../state/gameStore'

export default function BuyMenu() {
  const { showBuyMenu, setShowBuyMenu, player, weapons, buyWeapon, buyArmor, roundPhase } = useGameStore()
  
  if (!showBuyMenu || roundPhase !== 'buy') return null
  
  const weaponList = Object.values(weapons).filter(w => w.id !== 'pistol')
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 flex items-center justify-center z-40 pointer-events-auto"
        onClick={(e) => e.target === e.currentTarget && setShowBuyMenu(false)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700 w-[500px]"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">BUY MENU</h2>
            <div className="text-yellow-400 font-bold text-xl">${player.money}</div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            {weaponList.map((weapon) => {
              const owned = player.weapons.includes(weapon.id)
              const canAfford = player.money >= weapon.price
              
              return (
                <button
                  key={weapon.id}
                  onClick={() => buyWeapon(weapon.id)}
                  disabled={owned || !canAfford}
                  className={`p-4 rounded-lg text-left transition-all ${
                    owned
                      ? 'bg-green-900/50 border border-green-700'
                      : canAfford
                      ? 'bg-gray-700 hover:bg-gray-600 border border-transparent'
                      : 'bg-gray-900 border border-gray-800 opacity-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-white font-bold">{weapon.name}</span>
                    <span className={owned ? 'text-green-400' : 'text-yellow-400'}>
                      {owned ? 'OWNED' : `$${weapon.price}`}
                    </span>
                  </div>
                  <div className="text-gray-400 text-sm">
                    DMG: {weapon.damage} | RPM: {Math.floor(60000 / weapon.fireRate)}
                  </div>
                </button>
              )
            })}
          </div>
          
          <div className="border-t border-gray-700 pt-4">
            <button
              onClick={buyArmor}
              disabled={player.armor >= 100 || player.money < 1000}
              className={`w-full p-4 rounded-lg transition-all ${
                player.armor >= 100
                  ? 'bg-green-900/50 border border-green-700'
                  : player.money >= 1000
                  ? 'bg-gray-700 hover:bg-gray-600'
                  : 'bg-gray-900 opacity-50'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-white font-bold">Kevlar + Helmet</span>
                <span className={player.armor >= 100 ? 'text-green-400' : 'text-yellow-400'}>
                  {player.armor >= 100 ? 'OWNED' : '$1000'}
                </span>
              </div>
            </button>
          </div>
          
          <button
            onClick={() => setShowBuyMenu(false)}
            className="mt-4 w-full py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Close (B)
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
