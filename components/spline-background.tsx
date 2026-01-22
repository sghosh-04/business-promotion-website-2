"use client"

import React from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"

function EarthAxis() {
  const groupRef = useRef(null)
  const meshRef = useRef(null)

  React.useEffect(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.PI / 6 // Tilt like Earth's 23.5 degree axis
    }
  }, [])

  useFrame(({ clock }) => {
    if (groupRef.current && meshRef.current) {
      const t = clock.getElapsedTime()

      // Spiral motion - sphere moves outward and inward while rotating
      const spiralRadius = 2 + Math.sin(t * 0.4) * 1.5
      groupRef.current.position.x = Math.cos(t * 0.5) * spiralRadius
      groupRef.current.position.y = Math.sin(t * 0.3) * 2
      groupRef.current.position.z = Math.sin(t * 0.4) * spiralRadius

      // Rotating spin on multiple axes
      groupRef.current.rotation.x += 0.005
      groupRef.current.rotation.y += 0.008

      // Pulsing scale effect
      const pulse = 1 + Math.sin(t * 1.5) * 0.15
      meshRef.current.scale.set(pulse, pulse, pulse)
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Wireframe sphere */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 4]} />
        <meshPhongMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.4} wireframe={true} />
      </mesh>

      {/* Rotation axis line */}
      <line position={[0, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([-0, -1.5, 0, 0, 1.5, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#fbbf24" linewidth={3} emissive="#fbbf24" />
      </line>
    </group>
  )
}

function Background3D() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 75 }} className="w-full h-full" gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ec4899" />
      <pointLight position={[-10, -10, 10]} intensity={0.8} color="#a855f7" />
      <pointLight position={[0, 0, 5]} intensity={0.6} color="#06b6d4" />

      <EarthAxis />

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
    </Canvas>
  )
}

export function SplineBackground() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      <Background3D />
    </div>
  )
}
