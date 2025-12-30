
import React from 'react';
import { AIAnalysis } from '../types';
import { ICONS } from '../constants';

interface AIInsightsProps {
  analysis: AIAnalysis | null;
  loading: boolean;
}

const AIInsights: React.FC<AIInsightsProps> = ({ analysis, loading }) => {
  const currencyFormatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  // Helper to assign icons to tips based on content
  const getTipIcon = (tip: string, index: number) => {
    const t = tip.toLowerCase();
    if (t.includes('soil') || t.includes('nutrient') || t.includes('nitrogen')) return <ICONS.Soil />;
    if (t.includes('water') || t.includes('irrigation') || t.includes('drip')) return <ICONS.Water />;
    if (t.includes('fertilizer') || t.includes('manure') || t.includes('organic')) return <ICONS.Fertilizer />;
    if (t.includes('pest') || t.includes('insect') || t.includes('disease')) return <ICONS.Pest />;
    if (t.includes('harvest') || t.includes('yield') || t.includes('storage')) return <ICONS.Harvest />;
    
    // Default rotation of icons if no keywords match
    const defaults = [<ICONS.Plant />, <ICONS.Chart />, <ICONS.Clock />];
    return defaults[index % defaults.length];
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin"></div>
          <h3 className="text-xl font-bold text-slate-800">Searching Real-time Data...</h3>
        </div>
        <p className="text-slate-500 text-sm italic">Fetching weather forecasts and mandi prices for your region...</p>
        <div className="space-y-4">
          <div className="h-4 bg-slate-100 rounded animate-pulse w-3/4"></div>
          <div className="h-4 bg-slate-100 rounded animate-pulse w-full"></div>
          <div className="h-32 bg-slate-50 rounded animate-pulse w-full"></div>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden animate-fade-in lg:sticky lg:top-24 max-h-[calc(100vh-140px)] overflow-y-auto custom-scrollbar">
      <div className="p-6 bg-emerald-900 text-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">FarmIQ Field Intelligence</h3>
          <div className={`px-4 py-1 rounded-full text-sm font-bold shadow-sm bg-white text-emerald-900`}>
            Score: {analysis.suitabilityScore}/100
          </div>
        </div>
        <p className="text-emerald-100 text-sm leading-relaxed">
          {analysis.projectedOutcome}
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Recommended Alternative Section */}
        {analysis.suggestedAlternative && (
          <div className="bg-indigo-50 border-2 border-indigo-100 rounded-xl p-5 shadow-sm">
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-xl">💡</span>
              <h4 className="text-sm font-bold text-indigo-900 uppercase tracking-widest">Recommended Alternative</h4>
            </div>
            <div className="mb-3">
              <span className="text-xs font-bold text-indigo-500 block mb-1">CROP SWITCH</span>
              <span className="text-lg font-bold text-indigo-900">{analysis.suggestedAlternative.cropType}</span>
            </div>
            <p className="text-sm text-indigo-800/80 mb-4 leading-relaxed">
              {analysis.suggestedAlternative.reason}
            </p>
            <div className="flex justify-between border-t border-indigo-200/50 pt-3">
              <div>
                <span className="text-[10px] font-bold text-indigo-400 block">PROFIT BOOST</span>
                <span className="text-sm font-bold text-emerald-600">+{currencyFormatter.format(analysis.suggestedAlternative.estimatedProfitBoost)}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold text-indigo-400 block">RISK REDUCTION</span>
                <span className="text-sm font-bold text-indigo-600">-{analysis.suggestedAlternative.riskReduction}%</span>
              </div>
            </div>
          </div>
        )}

        {/* Optimization Tips Section */}
        {analysis.optimizationTips && analysis.optimizationTips.length > 0 && (
          <div>
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-4 flex items-center">
              <span className="bg-amber-100 text-amber-600 p-1 rounded-md mr-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </span>
              Efficiency Boosters
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {analysis.optimizationTips.map((tip, i) => (
                <div key={i} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100 group hover:border-emerald-200 hover:bg-white transition-all">
                  <div className="flex-shrink-0 p-2 bg-white text-emerald-500 rounded-lg shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                    {getTipIcon(tip, i)}
                  </div>
                  <p className="text-xs font-medium text-slate-600 leading-tight py-1">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-3">Key Recommendations</h4>
          <ul className="space-y-2">
            {analysis.recommendations.map((rec, i) => (
              <li key={i} className="flex items-start space-x-3 text-sm text-slate-600">
                <span className="flex-shrink-0 w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5">✓</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
          <h4 className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">Weather & Market Risk</h4>
          <p className="text-sm text-amber-900/80 leading-relaxed italic">
            "{analysis.riskAnalysis}"
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-3">Water Efficiency</h4>
          <p className="text-sm text-slate-600">
            {analysis.waterEfficiencyPlan}
          </p>
        </div>

        {analysis.sources && analysis.sources.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Data Sources</h4>
            <div className="flex flex-wrap gap-2">
              {analysis.sources.slice(0, 3).map((source, i) => (
                <a 
                  key={i} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded hover:bg-slate-200 transition-colors truncate max-w-[120px]"
                >
                  {source.title}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f8fafc;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
};

export default AIInsights;
