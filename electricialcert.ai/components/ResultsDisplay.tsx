
import React from 'react';
import type { CircuitBreaker } from '../types';
import { Icon } from './common/Icon';

interface ResultsDisplayProps {
  breakers: CircuitBreaker[];
  onSave?: () => void;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ breakers, onSave }) => {

  const downloadFile = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportToJson = () => {
    const jsonString = JSON.stringify(breakers, null, 2);
    downloadFile('breakers.json', jsonString, 'application/json');
  };

  const exportToCsv = () => {
    if (breakers.length === 0) return;
    const headers = Object.keys(breakers[0]).join(',');
    const rows = breakers.map(row => Object.values(row).join(','));
    const csvString = [headers, ...rows].join('\n');
    downloadFile('breakers.csv', csvString, 'text/csv');
  };
  
  const stateColor = (state: string) => {
    switch(state) {
        case 'ON': return 'bg-green-500 text-white';
        case 'OFF': return 'bg-red-500 text-white';
        case 'TRIPPED': return 'bg-yellow-500 text-black';
        default: return 'bg-gray-500 text-white';
    }
  }

  return (
    <div className="bg-brand-surface p-6 rounded-lg shadow-lg w-full">
      <h3 className="text-2xl font-bold mb-4">Extracted Information</h3>
      {breakers.length > 0 ? (
        <>
          <div className="flex flex-wrap gap-4 mb-4">
            <button onClick={exportToJson} className="flex items-center space-x-2 px-4 py-2 bg-brand-primary hover:bg-blue-500 rounded-md transition-colors">
                <Icon icon="json" className="w-5 h-5" />
                <span>Export JSON</span>
            </button>
            <button onClick={exportToCsv} className="flex items-center space-x-2 px-4 py-2 bg-brand-secondary hover:bg-teal-500 rounded-md transition-colors">
                <Icon icon="csv" className="w-5 h-5" />
                <span>Export CSV</span>
            </button>
            {onSave && (
                <button 
                  onClick={onSave} 
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md transition-colors text-white font-bold"
                >
                    <Icon icon="check" className="w-5 h-5" />
                    <span>Save & Complete</span>
                </button>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left table-auto">
              <thead className="bg-gray-700 text-brand-text-dim uppercase text-sm">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Label</th>
                  <th className="p-3">Amperage</th>
                  <th className="p-3">State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {breakers.map((breaker, index) => (
                  <tr key={index} className="hover:bg-gray-700">
                    <td className="p-3 font-mono">{breaker.id}</td>
                    <td className="p-3">{breaker.label}</td>
                    <td className="p-3">{breaker.amperage}</td>
                    <td className="p-3">
                        <span className={`px-2 py-1 text-xs font-bold rounded-full ${stateColor(breaker.state)}`}>
                            {breaker.state}
                        </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="text-brand-text-dim">No circuit breaker information has been extracted yet.</p>
      )}
    </div>
  );
};
