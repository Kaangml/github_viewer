// src/components/DetailsPanel.tsx
import React from 'react';
import { useGraphStore } from '../store/graphStore';
import { X } from 'lucide-react'; // Using lucide-react for a close icon

const DetailItem: React.FC<{ label: string; value: any }> = ({ label, value }) => {
  const formattedLabel = label.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  
  if (typeof value === 'string' && (value.startsWith('http') || value.startsWith('www'))) {
    return (
      <div className="mb-3">
        <p className="text-sm font-semibold text-gray-400">{formattedLabel}</p>
        <a href={value} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline break-words">
          {value}
        </a>
      </div>
    );
  }

  return (
    <div className="mb-3">
      <p className="text-sm font-semibold text-gray-400">{formattedLabel}</p>
      <p className="text-base text-gray-200">{Array.isArray(value) ? value.join(', ') : value}</p>
    </div>
  );
};

export const DetailsPanel: React.FC = () => {
  const { selectedNode, setSelectedNode } = useGraphStore();

  if (!selectedNode) return null;

  return (
    <div className="p-4 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">{selectedNode.label}</h2>
        <button onClick={() => setSelectedNode(null)} className="p-1 rounded-full hover:bg-white/20">
          <X size={20} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2">
        <div className="mb-4">
          <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full bg-opacity-30`} style={{ backgroundColor: selectedNode.color, color: 'white' }}>
            {selectedNode.type}
          </span>
        </div>

        {selectedNode.details && Object.entries(selectedNode.details).map(([key, value]) => (
          <DetailItem key={key} label={key} value={value} />
        ))}
      </div>
    </div>
  );
};