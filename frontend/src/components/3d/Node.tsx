// src/components/3d/Node.tsx
import React, { useState } from 'react';
import { Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useGraphStore } from '../../store/graphStore';

const textMaterial = new THREE.MeshStandardMaterial({ color: '#222222' });

export const Node: React.FC<{ node: any }> = ({ node }) => {
  const [isHovered, setIsHovered] = useState(false);
  const setSelectedNode = useGraphStore((state) => state.setSelectedNode);

  const isModule = node.type === 'module';
  const color = node.color || '#ffffff';
  
  const cardDimensions: [width: number, height: number, depth: number] = isModule 
    ? [14, 7, 0.5] 
    : [10, 5, 0.5];

  const handleClick = (event: any) => {
    event.stopPropagation();
    setSelectedNode(node);
  };

  // If a node has no position, don't render it to prevent crashes.
  if (node.x === undefined || node.y === undefined || node.z === undefined) {
    return null;
  }

  return (
    <group
      position={[node.x, node.y, node.z]}
      onPointerOver={(e) => { e.stopPropagation(); setIsHovered(true); }}
      onPointerOut={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <RoundedBox
        args={cardDimensions}
        radius={0.2}
        smoothness={4}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHovered ? 0.5 : 0.15}
          toneMapped={false}
        />
      </RoundedBox>

      <Text
        material={textMaterial}
        fontSize={isModule ? 1 : 0.8}
        maxWidth={cardDimensions[0] - 1}
        anchorX="center"
        anchorY="middle"
        position-z={cardDimensions[2] / 2 + 0.01}
      >
        {node.label}
      </Text>
    </group>
  );
};