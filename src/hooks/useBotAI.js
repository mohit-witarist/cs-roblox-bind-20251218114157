import { useRef, useCallback } from 'react'
import { Vector3 } from 'three'
import { useGameStore } from '../state/gameStore'

export function useBotAI() {
  const { player, bots, damagePlayer, difficulty, team } = useGameStore()
  
  const getAccuracy = useCallback(() => {
    switch (difficulty) {
      case 'easy': return 0.2
      case 'normal': return 0.4
      case 'hard': return 0.7
      default: return 0.4
    }
  }, [difficulty])
  
  const getReactionTime = useCallback(() => {
    switch (difficulty) {
      case 'easy': return 1000
      case 'normal': return 500
      case 'hard': return 200
      default: return 500
    }
  }, [difficulty])
  
  const updateBot = useCallback((bot, delta, playerPosition, rigidBodyRef) => {
    if (bot.health <= 0 || !rigidBodyRef?.current) return bot
    
    const botPos = new Vector3(...bot.position)
    const playerPos = new Vector3(...playerPosition)
    const distanceToPlayer = botPos.distanceTo(playerPos)
    
    const isEnemy = bot.team !== team
    
    let newState = bot.state
    let newTarget = bot.target
    let velocity = { x: 0, y: 0, z: 0 }
    
    if (isEnemy) {
      if (distanceToPlayer < 30) {
        newState = 'combat'
        newTarget = playerPosition
        
        const direction = new Vector3()
          .subVectors(playerPos, botPos)
          .normalize()
        
        if (distanceToPlayer > 10) {
          velocity = {
            x: direction.x * 4,
            y: 0,
            z: direction.z * 4
          }
        } else if (distanceToPlayer < 5) {
          velocity = {
            x: -direction.x * 3,
            y: 0,
            z: -direction.z * 3
          }
        }
        
        const now = Date.now()
        if (now - bot.lastShot > 300 && Math.random() < getAccuracy()) {
          damagePlayer(15)
          return { ...bot, state: newState, target: newTarget, lastShot: now }
        }
      } else {
        newState = 'patrol'
        const patrolTarget = getPatrolPoint(bot)
        const direction = new Vector3()
          .subVectors(new Vector3(...patrolTarget), botPos)
          .normalize()
        
        velocity = {
          x: direction.x * 3,
          y: 0,
          z: direction.z * 3
        }
      }
    } else {
      newState = 'follow'
      const followDistance = 5 + Math.random() * 3
      
      if (distanceToPlayer > followDistance) {
        const direction = new Vector3()
          .subVectors(playerPos, botPos)
          .normalize()
        
        velocity = {
          x: direction.x * 5,
          y: 0,
          z: direction.z * 5
        }
      }
      
      const nearestEnemy = bots.find(b => 
        b.team !== team && 
        b.health > 0 && 
        botPos.distanceTo(new Vector3(...b.position)) < 25
      )
      
      if (nearestEnemy) {
        newState = 'combat'
        newTarget = nearestEnemy.position
      }
    }
    
    if (rigidBodyRef.current) {
      const currentVel = rigidBodyRef.current.linvel()
      rigidBodyRef.current.setLinvel({
        x: velocity.x,
        y: currentVel.y,
        z: velocity.z
      }, true)
    }
    
    return { ...bot, state: newState, target: newTarget }
  }, [team, bots, damagePlayer, getAccuracy])
  
  return { updateBot, getAccuracy, getReactionTime }
}

function getPatrolPoint(bot) {
  const baseX = bot.team === 'ct' ? -15 : 15
  const baseZ = bot.team === 'ct' ? -15 : 15
  
  return [
    baseX + (Math.random() - 0.5) * 20,
    1,
    baseZ + (Math.random() - 0.5) * 20
  ]
}
