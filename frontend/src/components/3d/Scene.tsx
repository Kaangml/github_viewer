// src/components/3d/Scene.tsx
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Graph3D } from './Graph3D';
import { useGraphStore } from '../../store/graphStore';

interface GraphData {
  nodes: any[];
  edges: any[];
}

interface SceneProps {
  data: GraphData;
}

export const Scene: React.FC<SceneProps> = ({ data }) => {
  const setSelectedNode = useGraphStore((state) => state.setSelectedNode);

  return (
    <Canvas 
      camera={{ position: [0, 0, 80], fov: 50 }} // Adjusted camera position
      onPointerMissed={() => setSelectedNode(null)}
    >
      <color attach="background" args={['#0a0a1a']} />
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 100]} intensity={1.5} />
      
      <Suspense fallback={null}>
        <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Graph3D data={data} />

        <EffectComposer>
          <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} intensity={0.8} />
        </EffectComposer>
      </Suspense>
      
      <OrbitControls 
        enablePan={true} 
        enableZoom={true} 
        enableRotate={true}
        autoRotate={false} // Disabled auto-rotate for better usability
      />
    </Canvas>
  );
};
