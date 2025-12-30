
import React from 'react';
import { ICONS } from '../constants';
import { AppView } from '../types';

interface HeaderProps {
  onReset: () => void;
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

const Header: React.FC<HeaderProps> = ({ onReset, currentView, onViewChange }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-6xl">
        <div 
          className="flex items-center space-x-2 cursor-pointer group"
          onClick={() => {
            onReset();
            onViewChange('planner');
          }}
        >
          <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
            <ICONS.Plant />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">FarmIQ</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Crop Intelligence</p>
          </div>
        </div>
        
        <nav className="hidden md:flex space-x-2">
          <button 
            onClick={() => onViewChange('planner')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${currentView === 'planner' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Planner
          </button>
          <button 
            onClick={() => onViewChange('history')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${currentView === 'history' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            History
          </button>
          <button 
            onClick={() => onViewChange('marketplace')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${currentView === 'marketplace' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Marketplace
          </button>
        </nav>

        {/* Mobile Navigation (Brief version) */}
        <div className="md:hidden flex space-x-1">
           <button onClick={() => onViewChange('history')} className="p-2 text-slate-400 hover:text-emerald-600"><ICONS.Clock /></button>
           <button onClick={() => onViewChange('marketplace')} className="p-2 text-slate-400 hover:text-emerald-600"><ICONS.Market /></button>
        </div>
      </div>
    </header>
  );
};

export default Header;
