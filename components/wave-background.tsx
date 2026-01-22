"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

function WavePoints() {
  const count = 80
  const sep = 1.8
  
  const [positions, colors] = useMemo(() => {
    const positions = []
    const colors = []
    const color = new THREE.Color()
    
    for (let xi = 0; xi < count; xi++) {
      for (let zi = 0; zi < count; zi++) {
        const x = sep * (xi - count / 2)
        const z = sep * (zi - count / 2)
        const y = 0
        positions.push(x, y, z)
        
        // Gradient based on X position
        const mx = (x / (count * sep)) + 0.5
        // Purple to Cyan gradient
        color.setHSL(0.8 + mx * 0.15, 0.8, 0.6)
        colors.push(color.r, color.g, color.b)
      }
    }
    return [new Float32Array(positions), new Float32Array(colors)]
  }, [])

  const bufferRef = useRef<THREE.BufferAttribute>(null)
  const colorRef = useRef<THREE.BufferAttribute>(null)

  // Reusable objects for animation loop to improve performance
  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), [])
  const mousePos = useMemo(() => new THREE.Vector3(), [])
  const tempColor = useMemo(() => new THREE.Color(), [])
  const hoverColor = useMemo(() => new THREE.Color("#22d3ee"), []) // Cyan hover color

  useFrame((state) => {
    if (!bufferRef.current || !colorRef.current) return
    
    const t = state.clock.getElapsedTime() * 0.2
    const positionsArray = bufferRef.current.array as Float32Array
    const colorsArray = colorRef.current.array as Float32Array
    const radius = count * sep * 0.5

    // Raycast for mouse interaction
    raycaster.setFromCamera(state.pointer, state.camera)
    raycaster.ray.intersectPlane(plane, mousePos)
    
    let i = 0
    for (let xi = 0; xi < count; xi++) {
      for (let zi = 0; zi < count; zi++) {
        const x = sep * (xi - count / 2)
        const z = sep * (zi - count / 2)
        
        // Wave calculation
        let y = Math.sin(x * 0.1 + t) * 3
        y += Math.sin(z * 0.1 + t * 0.5) * 3
        y += Math.sin((x + z) * 0.05 + t * 0.5) * 2
        positionsArray[i + 1] = y

        // Color interaction
        const mx = (x / (count * sep)) + 0.5
        const dx = mousePos.x - x
        const dz = mousePos.z - z
        const dist = Math.sqrt(dx * dx + dz * dz)
        const hoverRadius = 20
        
        // Reset to base color
        tempColor.setHSL(0.8 + mx * 0.15, 0.8, 0.6)

        // Mix with hover color if close to mouse
        if (dist < hoverRadius) {
          const intensity = 1 - dist / hoverRadius
          tempColor.lerp(hoverColor, intensity * 0.8)
        }

        // Fade out at edges
        const xNorm = x / radius
        const zNorm = z / radius
        const edgeDist = Math.sqrt(xNorm * xNorm + zNorm * zNorm)
        let fade = Math.max(0, 1 - Math.pow(edgeDist, 2.5))

        // Extra fade for bottom portion
        if (zNorm > 0) {
          fade *= 1 - zNorm * 0.8
        }

        tempColor.multiplyScalar(fade)

        colorsArray[i] = tempColor.r
        colorsArray[i + 1] = tempColor.g
        colorsArray[i + 2] = tempColor.b

        i += 3
      }
    }
    bufferRef.current.needsUpdate = true
    colorRef.current.needsUpdate = true
  })

  return (
    <points position={[0, -10, -20]} rotation={[Math.PI / 3.5, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute
          ref={bufferRef}
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          ref={colorRef}
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.22}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export function WaveBackground() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 10, 35], fov: 50 }}
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <WavePoints />
      </Canvas>
    </div>
  )
}