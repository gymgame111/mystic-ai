import React from 'react';
import { FORTUNE_METHODS } from '../constants';
import { FortuneMethod } from '../types';

interface MethodSelectorProps {
  onSelect: (method: FortuneMethod) => void;
}

const MethodSelector: React.FC<MethodSelectorProps> = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {FORTUNE_METHODS.map((method) => (
        <button
          key={method.id}
          onClick={() => onSelect(method)}
          className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:bg-slate-800/80 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] text-left flex flex-col items-center justify-center min-h-[200px]"
        >
          <div className="text-purple-400 mb-4 group-hover:text-purple-300 transform group-hover:scale-110 transition-transform duration-300 bg-slate-950 p-4 rounded-full border border-slate-700">
            {method.icon}
          </div>
          <h3 className="text-xl font-bold text-slate-100 mb-2 font-kanit">
            {method.title}
          </h3>
          <p className="text-sm text-slate-400 text-center font-sarabun">
            {method.description}
          </p>
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </button>
      ))}
    </div>
  );
};

export default MethodSelector;
