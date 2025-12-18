import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { Sky, PointerLockControls } from '@react-three/drei'
import { Suspense } from 'react'
import Player from '../components/Player'
import Bot from '../components/Bot'
import Map from '../components/Map'
import { useGameStore } from '../state/gameStore'

export default function FPSScene() {
  const { bots } = useGameStore()
  
  return (
    <Canvas
      camera={{ fov: 75, near: 0.1, far: 1000 }}
      shadows
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    >
      <Sky sunPosition={[100, 50, 100]} />
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[50, 50, 25]}
        intensity={1}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={100}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
      
      <Suspense fallback={null}>
        <Physics gravity={[0, -20, 0]} timeStep="vary">
          <Player />
          <Map />
          {bots.map(bot => (
            <Bot key={bot.id} bot={bot} />
          ))}
        </Physics>
      </Suspense>
    </Canvas>
  )
}
