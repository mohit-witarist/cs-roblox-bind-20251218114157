import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../state/gameStore'

export default function KillFeed() {
  const { killFeed } = useGameStore()
  
  return (
    <div className="absolute top-20 right-4 z-20 pointer-events-none">
      <AnimatePresence>
        {killFeed.map((kill) => (
          <motion.div
            key={kill.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="flex items-center gap-2 bg-gray-900/80 px-3 py-1 rounded mb-1"
          >
            <span className="text-yellow-400 font-bold">{kill.killer}</span>
            <span className="text-gray-500">
              {kill.isHeadshot ? '💀' : '🔫'}
            </span>
            <span className="text-red-400">{kill.victim}</span>
            {kill.isHeadshot && (
              <span className="text-xs bg-red-600 px-1 rounded">HEADSHOT</span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
