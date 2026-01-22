"use client"

import { Suspense, useRef, useEffect, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import type * as THREE from "three"

function Particle({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const timeRef = useRef(0)

  useFrame(({ clock }) => {
    if (meshRef.current) {
      timeRef.current = clock.getElapsedTime()
      meshRef.current.rotation.x += 0.002
      meshRef.current.rotation.y += 0.003
      meshRef.current.position.y = position[1] + Math.sin(timeRef.current * 0.8) * 0.3
      meshRef.current.position.x = position[0] + Math.cos(timeRef.current * 0.6) * 0.2
    }
  })

  return (
    <mesh ref={meshRef} position={position} scale={[0.3, 0.3, 0.3]}>
      <octahedronGeometry args={[0.5, 0]} />
      <meshPhongMaterial color="#c026d3" emissive="#9333ea" wireframe />
    </mesh>
  )
}

function ParticleScene() {
  const particles = [
    [-3, 2, -2],
    [3, 1.5, -1],
    [-2, -1, 0],
    [2, 2, 1],
    [0, -2, 2],
  ]

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#c026d3" />
      <pointLight position={[-5, -5, 5]} intensity={0.4} color="#6366f1" />

      {particles.map((pos, i) => (
        <Particle key={i} position={pos as [number, number, number]} />
      ))}
    </>
  )
}

export function ThreeDParticles() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return null

  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6] }}
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <Suspense fallback={null}>
          <ParticleScene />
        </Suspense>
      </Canvas>
    </div>
  )
}
