// src/pages/Home.tsx
import React, { useState, Suspense } from 'react';
import { useMutation } from '@tanstack/react-query';
import { DetailsPanel } from '../components/DetailsPanel';
import { useGraphStore } from '../store/graphStore';
import { motion, AnimatePresence } from 'framer-motion';

const Scene = React.lazy(() => 
  import('../components/3d/Scene').then(module => ({ default: module.Scene }))
);

interface GraphData {
  graph_type: string;
  nodes: any[];
  edges: any[];
  metadata: {
    tech_stack: string[];
    entities: string[];
    inferred_architecture: string;
  };
}

const fetchGraphData = async (repoUrl: string): Promise<GraphData> => {
  const response = await fetch('http://localhost:8000/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ repo_url: repoUrl }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const Home: React.FC = () => {
  const [repoUrl, setRepoUrl] = useState('https://github.com/example/repo');
  const { graphData, setGraphData, selectedNode } = useGraphStore();

  const mutation = useMutation<GraphData, Error, string>({
    mutationFn: fetchGraphData,
    onSuccess: (data) => {
      setGraphData(data);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(repoUrl);
  };

  return (
    <div className="w-screen h-screen bg-gray-900 text-white flex flex-col font-sans">
      <header className="absolute top-0 left-0 right-0 z-20 p-4">
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto flex gap-2 bg-white/10 backdrop-blur-sm p-2 rounded-xl">
          <input
            type="text"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            className="flex-grow p-2 bg-transparent border-none rounded-lg focus:outline-none"
            placeholder="Enter repository URL (mock)"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-500 transition-colors"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? 'Analyzing...' : 'Analyze'}
          </button>
        </form>
      </header>

      <main className="flex-1 relative">
        <AnimatePresence>
          {!graphData && (
            <motion.div 
              className="absolute inset-0 flex items-center justify-center z-10"
              exit={{ opacity: 0 }}
            >
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-2">Visualize Your Repository</h1>
                <p className="text-gray-400">Enter a repository URL to generate a 3D visualization.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Suspense fallback={
          <div className="absolute inset-0 flex items-center justify-center">Loading 3D assets...</div>
        }>
          {graphData && <Scene data={graphData} />}
        </Suspense>

        {mutation.isError && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 p-4 bg-red-500/50 rounded-lg z-10">
            Error: {mutation.error.message}
          </div>
        )}
      </main>

      <AnimatePresence>
        {selectedNode && (
          <motion.aside 
            className="absolute top-0 right-0 h-full w-96 bg-black/30 backdrop-blur-lg p-4 border-l border-white/10 z-20"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <DetailsPanel />
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
};