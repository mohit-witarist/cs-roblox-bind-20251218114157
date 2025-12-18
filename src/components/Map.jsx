import { RigidBody } from '@react-three/rapier'

export default function Map() {
  return (
    <group>
      <RigidBody type="fixed" colliders="cuboid">
        <mesh receiveShadow position={[0, -0.5, 0]}>
          <boxGeometry args={[100, 1, 100]} />
          <meshStandardMaterial color="#8b7355" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[-25, 2.5, 0]}>
          <boxGeometry args={[2, 5, 40]} />
          <meshStandardMaterial color="#a0522d" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[25, 2.5, 0]}>
          <boxGeometry args={[2, 5, 40]} />
          <meshStandardMaterial color="#a0522d" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[0, 2.5, -25]}>
          <boxGeometry args={[50, 5, 2]} />
          <meshStandardMaterial color="#a0522d" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[0, 2.5, 25]}>
          <boxGeometry args={[50, 5, 2]} />
          <meshStandardMaterial color="#a0522d" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh castShadow position={[-10, 1.5, -10]}>
          <boxGeometry args={[8, 3, 8]} />
          <meshStandardMaterial color="#cd853f" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh castShadow position={[10, 1.5, 10]}>
          <boxGeometry args={[8, 3, 8]} />
          <meshStandardMaterial color="#cd853f" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh castShadow position={[0, 1, 0]}>
          <boxGeometry args={[6, 2, 6]} />
          <meshStandardMaterial color="#deb887" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh castShadow position={[-15, 1.5, 10]}>
          <boxGeometry args={[4, 3, 12]} />
          <meshStandardMaterial color="#b8860b" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh castShadow position={[15, 1.5, -10]}>
          <boxGeometry args={[4, 3, 12]} />
          <meshStandardMaterial color="#b8860b" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh castShadow position={[-8, 0.75, 15]}>
          <boxGeometry args={[3, 1.5, 3]} />
          <meshStandardMaterial color="#8fbc8f" />
        </mesh>
      </RigidBody>
      
      <RigidBody type="fixed" colliders="cuboid">
        <mesh castShadow position={[8, 0.75, -15]}>
          <boxGeometry args={[3, 1.5, 3]} />
          <meshStandardMaterial color="#8fbc8f" />
        </mesh>
      </RigidBody>
      
      <group position={[-20, 0, -20]}>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[8, 0.1, 8]} />
          <meshStandardMaterial color="#1e40af" />
        </mesh>
        <mesh position={[0, 1.5, -3.5]} castShadow>
          <boxGeometry args={[6, 3, 1]} />
          <meshStandardMaterial color="#1e3a8a" />
        </mesh>
      </group>
      
      <group position={[20, 0, 20]}>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[8, 0.1, 8]} />
          <meshStandardMaterial color="#991b1b" />
        </mesh>
        <mesh position={[0, 1.5, 3.5]} castShadow>
          <boxGeometry args={[6, 3, 1]} />
          <meshStandardMaterial color="#7f1d1d" />
        </mesh>
      </group>
      
      <mesh position={[0, 0.02, -18]}>
        <boxGeometry args={[4, 0.04, 4]} />
        <meshStandardMaterial color="#ffd700" />
      </mesh>
      <mesh position={[0, 0.5, -18]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff6347" emissive="#ff6347" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}
