import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import { useGameStore } from '../state/gameStore'

export default function Weapon() {
  const { camera } = useThree()
  const groupRef = useRef()
  const { player, weapons } = useGameStore()
  const recoilOffset = useRef(0)
  const bobOffset = useRef(0)
  
  const weapon = weapons[player.currentWeapon]
  
  useFrame((state, delta) => {
    if (!groupRef.current) return
    
    bobOffset.current += delta * 5
    const bobY = Math.sin(bobOffset.current) * 0.01
    const bobX = Math.cos(bobOffset.current * 0.5) * 0.005
    
    recoilOffset.current *= 0.9
    
    const forward = new Vector3(0, 0, -1).applyQuaternion(camera.quaternion)
    const right = new Vector3(1, 0, 0).applyQuaternion(camera.quaternion)
    const up = new Vector3(0, 1, 0).applyQuaternion(camera.quaternion)
    
    groupRef.current.position.copy(camera.position)
    groupRef.current.position.addScaledVector(forward, 0.5)
    groupRef.current.position.addScaledVector(right, 0.2 + bobX)
    groupRef.current.position.addScaledVector(up, -0.2 + bobY - recoilOffset.current)
    
    groupRef.current.quaternion.copy(camera.quaternion)
  })
  
  const getWeaponGeometry = () => {
    switch (player.currentWeapon) {
      case 'pistol':
        return (
          <group>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.05, 0.12, 0.2]} />
              <meshStandardMaterial color="#2d2d2d" />
            </mesh>
            <mesh position={[0, 0.04, -0.15]}>
              <boxGeometry args={[0.03, 0.04, 0.1]} />
              <meshStandardMaterial color="#1a1a1a" />
            </mesh>
          </group>
        )
      case 'rifle':
        return (
          <group>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.06, 0.1, 0.6]} />
              <meshStandardMaterial color="#3d3d3d" />
            </mesh>
            <mesh position={[0, 0.06, 0.1]}>
              <boxGeometry args={[0.04, 0.04, 0.2]} />
              <meshStandardMaterial color="#2d2d2d" />
            </mesh>
            <mesh position={[0, -0.08, 0.15]}>
              <boxGeometry args={[0.03, 0.15, 0.08]} />
              <meshStandardMaterial color="#8b4513" />
            </mesh>
          </group>
        )
      case 'sniper':
        return (
          <group>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.05, 0.08, 0.9]} />
              <meshStandardMaterial color="#1a1a1a" />
            </mesh>
            <mesh position={[0, 0.08, -0.2]}>
              <cylinderGeometry args={[0.03, 0.03, 0.15]} />
              <meshStandardMaterial color="#333" />
            </mesh>
            <mesh position={[0, -0.1, 0.2]}>
              <boxGeometry args={[0.04, 0.2, 0.1]} />
              <meshStandardMaterial color="#5c4033" />
            </mesh>
          </group>
        )
      case 'smg':
        return (
          <group>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.06, 0.1, 0.35]} />
              <meshStandardMaterial color="#2a2a2a" />
            </mesh>
            <mesh position={[0, -0.1, 0.05]}>
              <boxGeometry args={[0.03, 0.12, 0.05]} />
              <meshStandardMaterial color="#1a1a1a" />
            </mesh>
          </group>
        )
      default:
        return null
    }
  }
  
  return (
    <group ref={groupRef}>
      {getWeaponGeometry()}
    </group>
  )
}
