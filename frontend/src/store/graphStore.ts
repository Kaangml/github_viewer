// src/store/graphStore.ts
import { create } from 'zustand';

interface NodeData {
  id: string;
  label: string;
  type: string;
  color?: string;
  details?: Record<string, any>;
  [key: string]: any; // Allow other properties
}

interface GraphData {
  graph_type: string;
  nodes: NodeData[];
  edges: any[];
  metadata: {
    tech_stack: string[];
    entities: string[];
    inferred_architecture: string;
  };
}

interface GraphState {
  graphData: GraphData | null;
  selectedNode: NodeData | null;
  setGraphData: (data: GraphData) => void;
  setSelectedNode: (node: NodeData | null) => void;
}

export const useGraphStore = create<GraphState>((set) => ({
  graphData: null,
  selectedNode: null,
  setGraphData: (data) => set({ graphData: data, selectedNode: null }), // Reset selection on new data
  setSelectedNode: (node) => set({ selectedNode: node }),
}));