// src/components/3d/Graph3D.tsx
import React, { useMemo } from 'react';
import { Node } from './Node';
import { Edge } from './Edge';

interface GraphData {
  nodes: any[];
  edges: any[];
}

// A dead-simple, hardcoded layout for debugging
const createHardcodedLayout = (data: GraphData) => {
  const nodes = JSON.parse(JSON.stringify(data.nodes));
  const nodeMap = new Map(nodes.map((n: any) => [n.id, n]));

  const positions: { [key: string]: [number, number, number] } = {
    // Center
    'example-app': [0, 20, 0],

    // Primary Spokes
    'backend': [-30, 0, 0],
    'frontend': [30, 0, 0],

    // Backend Children
    'fastapi': [-50, 10, 0],
    'pydantic': [-50, 0, 0],
    'sqlalchemy': [-50, -10, 0],
    'python': [-30, -15, 0],
    'auth_module': [-10, -15, 0],
    'ml_model_loader': [-10, -5, 0],


    // Frontend Children
    'react': [50, 5, 0],
    'axios': [50, -5, 0],
  };

  nodes.forEach((node: any) => {
    const pos = positions[node.id];
    if (pos) {
      node.x = pos[0];
      node.y = pos[1];
      node.z = pos[2];
    } else {
      // Place somewhere off to the side if not in the hardcoded list
      node.x = 0;
      node.y = -30;
      node.z = 0;
    }
  });

  return { nodes, edges: data.edges };
};


export const Graph3D: React.FC<{ data: GraphData }> = ({ data }) => {
  // We use the simple hardcoded layout now
  const graph = useMemo(() => createHardcodedLayout(data), [data]);

  return (
    <group>
      {graph.nodes.map((node: any) => (
        <Node key={node.id} node={node} />
      ))}
      {graph.edges.map((edge: any, i: number) => (
        <Edge key={i} edge={edge} nodes={graph.nodes} />
      ))}
    </group>
  );
};
