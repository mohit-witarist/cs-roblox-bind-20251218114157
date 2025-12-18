import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, CapsuleCollider } from '@react-three/rapier'
import { Vector3 } from 'three'
import { useGameStore } from '../state/gameStore'
import { useBotAI } from '../hooks/useBotAI'
import Character from './Character'

export default function Bot({ bot }) {
  const rigidBodyRef = useRef()
  const { player, updateBotPosition, team } = useGameStore()
  const { updateBot } = useBotAI()
  
  const isAlly = bot.team === team
  
  useFrame((state, delta) => {
    if (!rigidBodyRef.current || bot.health <= 0) return
    
    const pos = rigidBodyRef.current.translation()
    updateBotPosition(bot.id, [pos.x, pos.y, pos.z])
    
    updateBot(bot, delta, player.position, rigidBodyRef)
  })
  
  if (bot.health <= 0) {
    return (
      <group position={bot.position}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
          <capsuleGeometry args={[0.4, 1, 8, 16]} />
          <meshStandardMaterial color={isAlly ? '#1e40af' : '#991b1b'} />
        </mesh>
      </group>
    )
  }
  
  return (
    <RigidBody
      ref={rigidBodyRef}
      position={bot.position}
      enabledRotations={[false, false, false]}
      linearDamping={2}
      mass={1}
      type="dynamic"
      colliders={false}
    >
      <CapsuleCollider args={[0.5, 0.4]} position={[0, 1, 0]} />
      <Character team={bot.team} isAlly={isAlly} />
    </RigidBody>
  )
}
