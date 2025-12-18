import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RigidBody, CapsuleCollider } from '@react-three/rapier'
import { Vector3, Raycaster } from 'three'
import { useFPSControls } from '../hooks/useFPSControls'
import { useGameStore } from '../state/gameStore'
import Weapon from './Weapon'

export default function Player() {
  const rigidBodyRef = useRef()
  const { camera } = useThree()
  const { player, bots, damageBot, weapons, shoot, setPlayerPosition } = useGameStore()
  const { keys, canShoot, isReloading } = useFPSControls(rigidBodyRef)
  
  const lastShot = useRef(0)
  const raycaster = useRef(new Raycaster())
  
  useEffect(() => {
    camera.position.set(0, 2, 0)
  }, [camera])
  
  useFrame((state, delta) => {
    if (!rigidBodyRef.current) return
    
    const pos = rigidBodyRef.current.translation()
    setPlayerPosition([pos.x, pos.y, pos.z])
    
    const weapon = weapons[player.currentWeapon]
    const now = Date.now()
    
    if (keys.current.mouse0 && canShoot.current && !isReloading.current) {
      if (now - lastShot.current >= weapon.fireRate) {
        if (shoot()) {
          lastShot.current = now
          
          const spread = weapon.spread * (1 + Math.random() * 0.5)
          const direction = new Vector3(0, 0, -1)
            .applyQuaternion(camera.quaternion)
            .add(new Vector3(
              (Math.random() - 0.5) * spread,
              (Math.random() - 0.5) * spread,
              0
            ))
            .normalize()
          
          raycaster.current.set(camera.position, direction)
          raycaster.current.far = 100
          
          bots.forEach(bot => {
            if (bot.health <= 0) return
            
            const botPos = new Vector3(...bot.position)
            const distance = camera.position.distanceTo(botPos)
            
            if (distance > 50) return
            
            const toBot = botPos.clone().sub(camera.position).normalize()
            const dot = direction.dot(toBot)
            
            if (dot > 0.95) {
              const headPos = botPos.clone().add(new Vector3(0, 1.5, 0))
              const toHead = headPos.clone().sub(camera.position).normalize()
              const headDot = direction.dot(toHead)
              const isHeadshot = headDot > 0.97
              
              damageBot(bot.id, weapon.damage, isHeadshot)
            }
          })
        }
        
        if (!weapon.automatic) {
          keys.current.mouse0 = false
        }
      }
    }
  })
  
  return (
    <>
      <RigidBody
        ref={rigidBodyRef}
        position={[0, 2, 0]}
        enabledRotations={[false, false, false]}
        linearDamping={0.5}
        mass={1}
        type="dynamic"
        colliders={false}
      >
        <CapsuleCollider args={[0.5, 0.5]} position={[0, 1, 0]} />
      </RigidBody>
      <Weapon />
    </>
  )
}
