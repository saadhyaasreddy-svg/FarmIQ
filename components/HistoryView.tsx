
import React from 'react';
import { HistoryItem } from '../types';

interface HistoryViewProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ history, onSelect, onClear }) => {
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm animate-fade-in">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
           <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">No Plans Found</h3>
        <p className="text-slate-500 max-w-xs mx-auto">Your agricultural planning history will appear here once you've generated your first analysis.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center px-2">
        <h2 className="text-2xl font-bold text-slate-800">Your History</h2>
        <button 
          onClick={onClear}
          className="text-xs font-bold text-rose-600 hover:text-rose-700 uppercase tracking-widest px-3 py-1 rounded-full hover:bg-rose-50 transition-all"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {history.sort((a, b) => b.timestamp - a.timestamp).map((item) => (
          <div 
            key={item.id}
            onClick={() => onSelect(item)}
            className="group bg-white rounded-2xl border border-slate-200 p-6 hover:border-emerald-500 hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-3">
               <div className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                 Score: {item.analysis.suitabilityScore}
               </div>
            </div>

            <div className="mb-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                {new Date(item.timestamp).toLocaleDateString()} • {item.data.location}
              </p>
              <h3 className="text-xl font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">
                {item.data.cropType}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-50 p-2 rounded-lg">
                <span className="text-[10px] text-slate-400 uppercase block font-bold">Area</span>
                <span className="text-sm font-bold text-slate-700">{item.data.areaSize} Acres</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg">
                <span className="text-[10px] text-slate-400 uppercase block font-bold">Profit Est.</span>
                <span className="text-sm font-bold text-emerald-600">₹{item.analysis.calculatedProfit.toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full py-2 bg-slate-900 text-white rounded-xl text-sm font-bold group-hover:bg-emerald-600 transition-colors">
              Re-view Analysis
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryView;
