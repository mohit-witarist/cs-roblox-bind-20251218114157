import { useEffect, useRef, useCallback } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { Vector3, Euler } from 'three'
import { useGameStore } from '../state/gameStore'

export function useFPSControls(rigidBodyRef, cameraRef) {
  const { camera, gl } = useThree()
  const { setPointerLocked, shoot, reload, switchWeapon, player, weapons, setShowBuyMenu, showBuyMenu, setShowScoreboard } = useGameStore()
  
  const keys = useRef({})
  const mouse = useRef({ x: 0, y: 0 })
  const euler = useRef(new Euler(0, 0, 0, 'YXZ'))
  const velocity = useRef(new Vector3())
  const direction = useRef(new Vector3())
  const canShoot = useRef(true)
  const isReloading = useRef(false)
  const isCrouching = useRef(false)
  const isRunning = useRef(false)
  
  const sensitivity = 0.002
  const walkSpeed = 8
  const runSpeed = 12
  const crouchSpeed = 4
  const jumpForce = 5
  
  const handleMouseMove = useCallback((e) => {
    if (document.pointerLockElement !== gl.domElement) return
    
    euler.current.setFromQuaternion(camera.quaternion)
    euler.current.y -= e.movementX * sensitivity
    euler.current.x -= e.movementY * sensitivity
    euler.current.x = Math.max(-Math.PI / 2 + 0.01, Math.min(Math.PI / 2 - 0.01, euler.current.x))
    camera.quaternion.setFromEuler(euler.current)
  }, [camera, gl.domElement])
  
  const handleMouseDown = useCallback((e) => {
    if (document.pointerLockElement !== gl.domElement) {
      gl.domElement.requestPointerLock()
      return
    }
    
    if (e.button === 0) {
      keys.current.mouse0 = true
    }
  }, [gl.domElement])
  
  const handleMouseUp = useCallback((e) => {
    if (e.button === 0) {
      keys.current.mouse0 = false
    }
  }, [])
  
  const handleKeyDown = useCallback((e) => {
    keys.current[e.code.toLowerCase()] = true
    
    if (e.code === 'KeyR' && !isReloading.current) {
      isReloading.current = true
      reload()
      setTimeout(() => {
        isReloading.current = false
      }, weapons[player.currentWeapon].reloadTime)
    }
    
    if (e.code === 'KeyB') {
      setShowBuyMenu(!showBuyMenu)
    }
    
    if (e.code === 'Tab') {
      e.preventDefault()
      setShowScoreboard(true)
    }
    
    if (e.code === 'Digit1') switchWeapon('pistol')
    if (e.code === 'Digit2') switchWeapon('rifle')
    if (e.code === 'Digit3') switchWeapon('smg')
    if (e.code === 'Digit4') switchWeapon('sniper')
    
    if (e.code === 'ShiftLeft') isRunning.current = true
    if (e.code === 'ControlLeft') isCrouching.current = true
  }, [reload, switchWeapon, setShowBuyMenu, showBuyMenu, setShowScoreboard, weapons, player.currentWeapon])
  
  const handleKeyUp = useCallback((e) => {
    keys.current[e.code.toLowerCase()] = false
    
    if (e.code === 'Tab') {
      setShowScoreboard(false)
    }
    if (e.code === 'ShiftLeft') isRunning.current = false
    if (e.code === 'ControlLeft') isCrouching.current = false
  }, [setShowScoreboard])
  
  const handlePointerLockChange = useCallback(() => {
    setPointerLocked(document.pointerLockElement === gl.domElement)
  }, [gl.domElement, setPointerLocked])
  
  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('keyup', handleKeyUp)
    document.addEventListener('pointerlockchange', handlePointerLockChange)
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('keyup', handleKeyUp)
      document.removeEventListener('pointerlockchange', handlePointerLockChange)
    }
  }, [handleMouseMove, handleMouseDown, handleMouseUp, handleKeyDown, handleKeyUp, handlePointerLockChange])
  
  useFrame((state, delta) => {
    if (!rigidBodyRef.current) return
    
    const speed = isCrouching.current ? crouchSpeed : isRunning.current ? runSpeed : walkSpeed
    
    direction.current.set(0, 0, 0)
    
    if (keys.current['keyw']) direction.current.z -= 1
    if (keys.current['keys']) direction.current.z += 1
    if (keys.current['keya']) direction.current.x -= 1
    if (keys.current['keyd']) direction.current.x += 1
    
    direction.current.normalize()
    
    const forward = new Vector3(0, 0, -1).applyQuaternion(camera.quaternion)
    forward.y = 0
    forward.normalize()
    
    const right = new Vector3(1, 0, 0).applyQuaternion(camera.quaternion)
    right.y = 0
    right.normalize()
    
    velocity.current.set(0, 0, 0)
    velocity.current.addScaledVector(forward, -direction.current.z * speed)
    velocity.current.addScaledVector(right, direction.current.x * speed)
    
    const currentVel = rigidBodyRef.current.linvel()
    rigidBodyRef.current.setLinvel({
      x: velocity.current.x,
      y: currentVel.y,
      z: velocity.current.z
    }, true)
    
    if (keys.current['space']) {
      const pos = rigidBodyRef.current.translation()
      if (pos.y < 1.5) {
        rigidBodyRef.current.setLinvel({
          x: currentVel.x,
          y: jumpForce,
          z: currentVel.z
        }, true)
      }
    }
    
    const pos = rigidBodyRef.current.translation()
    camera.position.set(pos.x, pos.y + (isCrouching.current ? 0.5 : 1), pos.z)
  })
  
  return {
    keys,
    canShoot,
    isReloading,
    isCrouching
  }
}
