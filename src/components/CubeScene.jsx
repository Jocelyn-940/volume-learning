import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const boxGeo = new THREE.BoxGeometry(0.95, 0.95, 0.95)
const edgeGeo = new THREE.EdgesGeometry(boxGeo)

function UnitCube({ position, color = '#4fc3f7' }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.95, 0.95, 0.95]} />
      <meshStandardMaterial color={color} transparent opacity={0.85} />
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial color="#333" linewidth={1} />
      </lineSegments>
    </mesh>
  )
}

// blocks: optional Set of "x,y,z" keys — if provided, only render cubes in the set
// colorFn: optional (x,y,z) => color string
function CubeGrid({ length, width, height, highlightLayer = -1, blocks, colorFn }) {
  const cubes = []
  // compute bounding box center for all modes
  const allPositions = []
  if (blocks) {
    blocks.forEach((key) => {
      const [x, y, z] = key.split(',').map(Number)
      allPositions.push([x, y, z])
    })
  } else {
    for (let x = 0; x < length; x++)
      for (let y = 0; y < height; y++)
        for (let z = 0; z < width; z++)
          allPositions.push([x, y, z])
  }

  if (allPositions.length === 0) return null

  const minX = Math.min(...allPositions.map((p) => p[0]))
  const maxX = Math.max(...allPositions.map((p) => p[0]))
  const minY = Math.min(...allPositions.map((p) => p[1]))
  const maxY = Math.max(...allPositions.map((p) => p[1]))
  const minZ = Math.min(...allPositions.map((p) => p[2]))
  const maxZ = Math.max(...allPositions.map((p) => p[2]))
  const cx = (minX + maxX) / 2
  const cy = (minY + maxY) / 2
  const cz = (minZ + maxZ) / 2

  for (const [x, y, z] of allPositions) {
    let color = '#4fc3f7'
    if (colorFn) {
      color = colorFn(x, y, z)
    } else if (highlightLayer >= 0 && y === highlightLayer) {
      color = '#ffeb3b'
    }
    cubes.push(
      <UnitCube
        key={`${x}-${y}-${z}`}
        position={[x - cx, y - cy, z - cz]}
        color={color}
      />
    )
  }
  return <group>{cubes}</group>
}

// blocks: Set of "x,y,z" strings for composite shapes
// colorFn: (x,y,z) => color for per-block coloring
export default function CubeScene({ length, width, height, highlightLayer = -1, blocks, colorFn }) {
  let maxDim
  if (blocks) {
    let maxCoord = 1
    blocks.forEach((key) => {
      const parts = key.split(',').map(Number)
      maxCoord = Math.max(maxCoord, ...parts.map((v) => v + 1))
    })
    maxDim = maxCoord
  } else {
    maxDim = Math.max(length, width, height)
  }
  const cameraDistance = maxDim * 2.2 + 3

  return (
    <div className="w-full h-[400px] rounded-2xl overflow-hidden bg-gradient-to-b from-slate-800 to-slate-900">
      <Canvas camera={{ position: [cameraDistance * 0.6, cameraDistance * 0.5, cameraDistance * 0.6], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={0.8} />
        <directionalLight position={[-3, 4, -3]} intensity={0.3} />
        <CubeGrid
          length={length}
          width={width}
          height={height}
          highlightLayer={highlightLayer}
          blocks={blocks}
          colorFn={colorFn}
        />
        <OrbitControls enablePan={false} minDistance={3} maxDistance={25} />
      </Canvas>
    </div>
  )
}
