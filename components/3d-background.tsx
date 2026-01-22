"use client"

import { Suspense, useRef, useEffect, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Icosahedron } from "@react-three/drei"
import type * as THREE from "three"

function RotatingCube() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.002
      meshRef.current.rotation.y += 0.003
      meshRef.current.rotation.z += 0.001
    }
  })

  return (
    <mesh ref={meshRef} position={[-2, 1, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshPhongMaterial color="#c026d3" emissive="#9333ea" wireframe={false} />
    </mesh>
  )
}

function FloatingIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null)
  const timeRef = useRef(0)

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.001
      meshRef.current.rotation.y += 0.002
      timeRef.current = clock.getElapsedTime()
      meshRef.current.position.y = Math.sin(timeRef.current * 0.5) * 0.5
    }
  })

  return (
    <mesh ref={meshRef} position={[2, 0, 0]}>
      <Icosahedron args={[0.8, 4]} />
      <meshPhongMaterial color="#6366f1" emissive="#4f46e5" wireframe={false} />
    </mesh>
  )
}

function FloatingSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const timeRef = useRef(0)

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.0008
      meshRef.current.rotation.y += 0.0012
      timeRef.current = clock.getElapsedTime()
      meshRef.current.position.x = Math.sin(timeRef.current * 0.4) * 1.5
      meshRef.current.position.z = Math.cos(timeRef.current * 0.3) * 1
    }
  })

  return (
    <mesh ref={meshRef} position={[0, -1.5, 0]}>
      <sphereGeometry args={[0.6, 32, 32]} />
      <meshPhongMaterial color="#7c3aed" emissive="#6d28d9" />
    </mesh>
  )
}

function TechTorus() {
  const meshRef = useRef<THREE.Mesh>(null)
  const timeRef = useRef(0)

  useFrame(({ clock }) => {
    if (meshRef.current) {
      timeRef.current = clock.getElapsedTime()
      meshRef.current.rotation.x += 0.0005
      meshRef.current.rotation.z += 0.001
      meshRef.current.position.y = Math.sin(timeRef.current * 0.3) * 0.3
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -2]} scale={0.5}>
      <torusGeometry args={[1.2, 0.4, 16, 100]} />
      <meshPhongMaterial color="#a855f7" emissive="#7c3aed" wireframe={false} />
    </mesh>
  )
}

function EnergyRing() {
  const meshRef = useRef<THREE.Mesh>(null)
  const timeRef = useRef(0)

  useFrame(({ clock }) => {
    if (meshRef.current) {
      timeRef.current = clock.getElapsedTime()
      meshRef.current.rotation.y += 0.002
      meshRef.current.scale.z = 1 + Math.sin(timeRef.current * 1.5) * 0.1
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]} rotation={[Math.PI * 0.2, 0, 0]}>
      <torusGeometry args={[2, 0.2, 16, 100]} />
      <meshPhongMaterial color="#06b6d4" emissive="#0891b2" wireframe={false} />
    </mesh>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#c026d3" />
      <pointLight position={[-10, -10, 10]} intensity={0.5} color="#6366f1" />

      <RotatingCube />
      <FloatingIcosahedron />
      <FloatingSphere />
      <TechTorus />
      <EnergyRing />

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </>
  )
}

export function ThreeDBackground() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return null

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 4.5] }}
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
