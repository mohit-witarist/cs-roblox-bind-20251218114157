import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Character({ team, isAlly }) {
  const groupRef = useRef()
  
  const bodyColor = team === 'ct' ? '#1e3a8a' : '#7f1d1d'
  const headColor = '#f5deb3'
  
  return (
    <group ref={groupRef}>
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial color={headColor} />
      </mesh>
      
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[0.5, 0.8, 0.3]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>
      
      <mesh position={[-0.35, 1, 0]}>
        <boxGeometry args={[0.2, 0.7, 0.2]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>
      <mesh position={[0.35, 1, 0]}>
        <boxGeometry args={[0.2, 0.7, 0.2]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>
      
      <mesh position={[-0.15, 0.35, 0]}>
        <boxGeometry args={[0.2, 0.7, 0.2]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>
      <mesh position={[0.15, 0.35, 0]}>
        <boxGeometry args={[0.2, 0.7, 0.2]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>
      
      {isAlly && (
        <mesh position={[0, 2.2, 0]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.5} />
        </mesh>
      )}
    </group>
  )
}
