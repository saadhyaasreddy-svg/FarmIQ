
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CropForm from './components/CropForm';
import Dashboard from './components/Dashboard';
import AIInsights from './components/AIInsights';
import HistoryView from './components/HistoryView';
import MarketplaceView from './components/MarketplaceView';
import { CropData, AIAnalysis, AppView, HistoryItem } from './types';
import { analyzeCropData } from './services/geminiService';
import { ICONS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('planner');
  const [currentData, setCurrentData] = useState<CropData | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load history from local storage using the new FarmIQ key
  useEffect(() => {
    const saved = localStorage.getItem('farmiq_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history to local storage
  useEffect(() => {
    localStorage.setItem('farmiq_history', JSON.stringify(history));
  }, [history]);

  const handleFormSubmit = async (data: CropData) => {
    setLoading(true);
    setError(null);
    setCurrentData(data);
    try {
      const result = await analyzeCropData(data);
      setAnalysis(result);
      
      // Save to history
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        data,
        analysis: result
      };
      setHistory(prev => [newItem, ...prev]);
    } catch (err) {
      console.error(err);
      setError("Failed to generate AI analysis. Please check your API key and network.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentData(null);
    setAnalysis(null);
    setError(null);
    setCurrentView('planner');
  };

  const handleSelectHistory = (item: HistoryItem) => {
    setCurrentData(item.data);
    setAnalysis(item.analysis);
    setCurrentView('planner');
  };

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to clear all your saved FarmIQ plans?")) {
      setHistory([]);
      localStorage.removeItem('farmiq_history');
    }
  };

  const lastLocation = currentData?.location || history[0]?.data.location || "";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header 
        onReset={handleReset} 
        currentView={currentView} 
        onViewChange={setCurrentView} 
      />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        {currentView === 'planner' && (
          <>
            {!currentData ? (
              <div className="max-w-2xl mx-auto animate-fade-in">
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                  <div className="bg-emerald-600 p-8 text-white">
                    <h2 className="text-3xl font-bold">Plan Your Next Crop</h2>
                    <p className="text-emerald-50 opacity-90 mt-2 text-lg">Enter field details to calculate seasonal output and labor optimization with FarmIQ.</p>
                  </div>
                  <CropForm onSubmit={handleFormSubmit} />
                </div>
              </div>
            ) : (
              <div className="space-y-8 animate-fade-in">
                {error && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-red-700">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <Dashboard data={currentData} analysis={analysis} />
                  </div>
                  <div className="lg:col-span-1">
                    <AIInsights analysis={analysis} loading={loading} />
                  </div>
                </div>
                
                <div className="flex flex-wrap justify-center mt-12 gap-4">
                  <button
                    onClick={handleReset}
                    className="px-8 py-3 bg-white border border-slate-300 text-slate-600 rounded-2xl hover:bg-slate-50 transition-all shadow-sm font-bold active:scale-95"
                  >
                    New Simulation
                  </button>
                  <button
                    onClick={() => setCurrentView('history')}
                    className="px-8 py-3 bg-emerald-600 text-white rounded-2xl hover:bg-emerald-700 transition-all shadow-lg font-bold active:scale-95"
                  >
                    View All Saved Plans
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {currentView === 'history' && (
          <HistoryView 
            history={history} 
            onSelect={handleSelectHistory}
            onClear={handleClearHistory}
          />
        )}

        {currentView === 'marketplace' && (
          <MarketplaceView location={lastLocation} />
        )}
      </main>

      <footer className="bg-slate-900 text-slate-500 py-10 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4 text-emerald-500">
            <ICONS.Plant />
            <span className="font-bold text-lg text-white">FarmIQ</span>
          </div>
          <p className="text-sm">&copy; {new Date().getFullYear()} FarmIQ Intelligence. Precise AI for Modern Farmers.</p>
          <div className="mt-4 flex justify-center space-x-6 text-xs uppercase tracking-widest font-bold">
             <button onClick={() => setCurrentView('planner')} className="hover:text-white transition-colors">Planner</button>
             <button onClick={() => setCurrentView('history')} className="hover:text-white transition-colors">History</button>
             <button onClick={() => setCurrentView('marketplace')} className="hover:text-white transition-colors">Market</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
