import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import Box from './Box'

export default function Scene() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <Suspense fallback={null}>
          <ambientLight />
          <pointLight position={[10, 10, 10]} />
          <Box />
        </Suspense>
      </Canvas>
    </div>
  )
}
