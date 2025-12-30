
import React, { useEffect, useState } from 'react';
import { MarketplaceData } from '../types';
import { getMarketplaceData } from '../services/geminiService';

interface MarketplaceViewProps {
  location: string;
}

const MarketplaceView: React.FC<MarketplaceViewProps> = ({ location }) => {
  const [data, setData] = useState<MarketplaceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMarketplace = async () => {
      if (!location) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await getMarketplaceData(location);
        setData(result);
      } catch (err) {
        setError("Could not load marketplace data for this location.");
      } finally {
        setLoading(false);
      }
    };
    fetchMarketplace();
  }, [location]);

  if (!location) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm animate-fade-in">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Enter Location First</h3>
        <p className="text-slate-500 max-w-xs mx-auto">We need your region to find local suppliers and market trends. Use the Planner to set your location.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white h-64 rounded-2xl border border-slate-100"></div>
        ))}
      </div>
    );
  }

  if (error) return <div className="p-8 text-center text-rose-600 font-medium">{error}</div>;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between px-2 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Market Intelligence</h2>
          <p className="text-slate-500 text-sm">Real-time local opportunities in {location}</p>
        </div>
        <div className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
          Live Feed Grounded by Google Search
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Nearby Suppliers */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center space-x-2 mb-6">
            <span className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </span>
            <h3 className="font-bold text-slate-800">Nearby Suppliers</h3>
          </div>
          <div className="space-y-4 flex-grow">
            {data?.nearbySuppliers.map((s, i) => (
              <div key={i} className="border-b border-slate-50 pb-3 last:border-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{s.name}</h4>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">{s.type}</p>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{s.distance}</span>
                </div>
                {s.contact && <p className="text-xs text-indigo-600 font-medium mt-1">{s.contact}</p>}
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-bold transition-all border border-slate-200 uppercase tracking-widest">
            View on Map
          </button>
        </div>

        {/* Trending Crops */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center space-x-2 mb-6">
            <span className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            </span>
            <h3 className="font-bold text-slate-800">Trending Crops</h3>
          </div>
          <div className="space-y-4 flex-grow">
            {data?.trendingCrops.map((c, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{c.name}</h4>
                  <span className={`text-[10px] font-black uppercase ${c.demand === 'High' ? 'text-rose-500' : 'text-emerald-500'}`}>
                    Demand: {c.demand}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-700 block">{c.priceTrend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Government Schemes */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center space-x-2 mb-6">
            <span className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </span>
            <h3 className="font-bold text-slate-800">Welfare & Subsidies</h3>
          </div>
          <div className="space-y-4 flex-grow">
            {data?.governmentSchemes.map((gs, i) => (
              <div key={i} className="group">
                <h4 className="text-sm font-bold text-slate-800 mb-1 group-hover:text-emerald-600 transition-colors">{gs.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-2 line-clamp-2">{gs.description}</p>
                <a href={gs.link} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest hover:underline">Apply Now →</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketplaceView;
