// src/components/3d/Edge.tsx
import React from 'react';
import { Line } from '@react-three/drei';
import { Vector3 } from 'three';

export const Edge: React.FC<{ edge: any, nodes: any[] }> = ({ edge, nodes }) => {
  const sourceId = typeof edge.source === 'object' ? edge.source.id : edge.source;
  const targetId = typeof edge.target === 'object' ? edge.target.id : edge.target;

  const sourceNode = nodes.find(n => n.id === sourceId);
  const targetNode = nodes.find(n => n.id === targetId);

  if (!sourceNode || !targetNode || sourceNode.x === undefined || targetNode.x === undefined) {
    return null;
  }

  const start = new Vector3(sourceNode.x, sourceNode.y, sourceNode.z);
  const end = new Vector3(targetNode.x, targetNode.y, targetNode.z);

  return (
    <Line
      points={[start, end]}
      color="white"
      lineWidth={0.5}
      transparent
      opacity={0.2}
    />
  );
};
