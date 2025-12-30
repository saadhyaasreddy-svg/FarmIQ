
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { CropData, AIAnalysis } from '../types';
import { ICONS } from '../constants';

interface DashboardProps {
  data: CropData;
  analysis: AIAnalysis | null;
}

const Dashboard: React.FC<DashboardProps> = ({ data, analysis }) => {
  const [showLaborModal, setShowLaborModal] = useState(false);

  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  const profitPotential = analysis?.calculatedProfit || 0;
  const lossRate = analysis?.calculatedLossRate || 0;
  const riskAmount = (profitPotential * lossRate) / 100;
  const netPotential = profitPotential - riskAmount;

  const chartData = [
    { name: 'Est. Gross Profit', value: profitPotential, fill: '#10b981' },
    { name: 'Risk Exposure', value: riskAmount, fill: '#f43f5e' },
  ];

  const laborData = [
    { name: 'Planned Hours', value: data.dailyWorkHours },
    { name: 'Rest/Other', value: 24 - data.dailyWorkHours },
  ];

  const totalLaborTime = data.dailyWorkHours * data.durationDays;

  return (
    <div className="space-y-6 relative">
      {/* Labor Modal */}
      {showLaborModal && analysis?.laborRecommendation && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in">
            <div className="bg-amber-600 p-6 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Labor Recommendation</h3>
                <p className="text-amber-100 text-xs">Optimized for {data.cropType} in {data.location}</p>
              </div>
              <button 
                onClick={() => setShowLaborModal(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <span className="text-5xl font-black text-amber-600">{analysis.laborRecommendation.hoursPerDay}</span>
                  <span className="text-slate-400 font-bold block uppercase tracking-tighter">HOURS PER DAY</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Scientific Reasoning</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">{analysis.laborRecommendation.reasoning}</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                  <h4 className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Impact on Yield</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">{analysis.laborRecommendation.impactOnYield}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                  <h4 className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">Optimal Daily Schedule</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">{analysis.laborRecommendation.optimalSchedule}</p>
                </div>
              </div>

              <button 
                onClick={() => setShowLaborModal(false)}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-colors shadow-lg"
              >
                Got it, Thank you!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Location & Weather Banner */}
      {analysis?.weather && (
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-lg overflow-hidden relative">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <svg className="w-4 h-4 text-emerald-200" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
                <span className="text-sm font-medium text-emerald-100 uppercase tracking-widest">{data.location}</span>
              </div>
              <h2 className="text-3xl font-bold">{analysis.weather.currentTemp}</h2>
              <p className="text-emerald-50 text-sm font-medium">{analysis.weather.condition}</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2 border-t md:border-t-0 md:border-l border-white/20 pt-4 md:pt-0 md:pl-8">
              <div>
                <p className="text-[10px] text-emerald-200 uppercase font-bold tracking-wider">Humidity</p>
                <p className="font-semibold">{analysis.weather.humidity}</p>
              </div>
              <div>
                <p className="text-[10px] text-emerald-200 uppercase font-bold tracking-wider">Rainfall</p>
                <p className="font-semibold">{analysis.weather.expectedRainfall}</p>
              </div>
              <div className="col-span-2 md:col-span-1">
                <p className="text-[10px] text-emerald-200 uppercase font-bold tracking-wider">Outlook</p>
                <p className="text-xs font-medium text-emerald-50 leading-tight">{analysis.weather.forecastSummary}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><ICONS.Plant /></div>
            <span className="text-sm font-medium text-slate-500">Current Crop</span>
          </div>
          <div className="text-2xl font-bold text-slate-800">{data.cropType}</div>
          <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{data.areaSize} Acres</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><ICONS.Market /></div>
            <span className="text-sm font-medium text-slate-500">Market Price</span>
          </div>
          <div className="text-xl font-bold text-slate-800 truncate">
            {analysis?.marketPriceInfo?.currentRate || 'Searching...'}
          </div>
          <div className="flex items-center mt-1 space-x-2">
             <span className="text-[10px] text-slate-400 uppercase tracking-wider truncate max-w-[120px]">
               {analysis?.marketPriceInfo?.sourceMandi || 'Local Mandi'}
             </span>
             {analysis?.marketPriceInfo?.trend === 'up' && <span className="text-[10px] text-emerald-500 font-bold">▲</span>}
             {analysis?.marketPriceInfo?.trend === 'down' && <span className="text-[10px] text-rose-500 font-bold">▼</span>}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm ring-2 ring-emerald-500/20">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><ICONS.Chart /></div>
            <span className="text-sm font-medium text-slate-500">Net Potential</span>
          </div>
          <div className="text-2xl font-bold text-slate-800">{formatter.format(netPotential)}</div>
          <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{lossRate.toFixed(1)}% Calculated Risk</div>
        </div>

        <div 
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-amber-400 transition-colors cursor-pointer group"
          onClick={() => setShowLaborModal(true)}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg group-hover:bg-amber-100"><ICONS.Clock /></div>
              <span className="text-sm font-medium text-slate-500">Labor Investment</span>
            </div>
            <div className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full group-hover:bg-amber-100">AI TIP</div>
          </div>
          <div className="text-2xl font-bold text-slate-800">{totalLaborTime} hrs</div>
          <div className="text-[10px] text-amber-500 mt-1 uppercase tracking-wider font-bold">View AI Recommendation →</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center">
              <span className="mr-2">Historical Price Trend</span>
              <span className="text-[10px] font-normal text-slate-400 uppercase tracking-widest">(Mandi Data Grounding)</span>
            </h3>
            <div className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">
              Monthly Avg
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analysis?.marketPriceInfo?.historicalData || []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="period" 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  dy={10}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(val) => `₹${val}`} 
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  formatter={(val) => [`₹${val}`, 'Rate/Quintal']}
                />
                <Bar 
                  dataKey="price" 
                  fill="#10b981" 
                  radius={[4, 4, 0, 0]}
                  maxBarSize={40}
                >
                  {(analysis?.marketPriceInfo?.historicalData || []).map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === (analysis?.marketPriceInfo?.historicalData?.length || 0) - 1 ? '#059669' : '#10b981'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Future Market Outlook</h3>
          {analysis?.marketPriceInfo?.futurePrediction ? (
            <div className="flex-grow space-y-4">
              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 text-center">
                <span className="text-[10px] font-bold text-emerald-600 uppercase block mb-1 tracking-widest">AI Forecast</span>
                <p className="text-2xl font-black text-emerald-800">{analysis.marketPriceInfo.futurePrediction.forecastedRate}</p>
                <div className="flex items-center justify-center space-x-1 mt-1">
                  <span className="text-xs font-medium text-emerald-600">{analysis.marketPriceInfo.futurePrediction.outlook}</span>
                  <span className="text-[10px] text-emerald-400">({analysis.marketPriceInfo.futurePrediction.confidenceScore}% confidence)</span>
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Market Drivers</span>
                {analysis.marketPriceInfo.futurePrediction.marketFactors.map((factor, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                    <span>{factor}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-grow flex items-center justify-center text-slate-400 italic text-sm">
              Analyzing market factors...
            </div>
          )}
        </div>
      </div>

      {/* Rotation Card */}
      {analysis?.rotationPlan && (
        <div className="bg-white p-6 rounded-2xl border-l-4 border-l-amber-500 border border-slate-200 shadow-sm">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><ICONS.Soil /></div>
              <div>
                <h3 className="text-lg font-bold text-slate-800 tracking-tight">Future Cycle: Crop Rotation</h3>
                <p className="text-xs text-slate-500 font-medium">Science-backed soil restoration strategy</p>
              </div>
            </div>
            <div className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Follow-up Strategy
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Next Recommended Crop</span>
              <p className="text-xl font-bold text-amber-700">{analysis.rotationPlan.nextCrop}</p>
              <p className="text-xs font-medium text-slate-500 italic">Best Season: {analysis.rotationPlan.idealSeason}</p>
            </div>
            <div className="md:col-span-2 flex flex-col justify-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase block mb-1">Growth Benefit</span>
                  <p className="text-sm text-slate-700 leading-tight">{analysis.rotationPlan.benefits}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="text-[10px] font-bold text-blue-600 uppercase block mb-1">Soil Impact</span>
                  <p className="text-sm text-slate-700 leading-tight">{analysis.rotationPlan.soilImpact}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
            <span className="mr-2">Financial Projection (INR)</span>
            <span className="text-xs font-normal text-slate-400">(Market Grounded)</span>
          </h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis tickFormatter={(value) => `₹${value / 1000}k`} />
                <Tooltip formatter={(value: number) => formatter.format(value)} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div 
          className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm cursor-pointer hover:bg-slate-50 transition-colors"
          onClick={() => setShowLaborModal(true)}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800">Time Allocation</h3>
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest border border-amber-200 px-2 py-0.5 rounded">Compare AI Recommended</span>
          </div>
          <div className="relative h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={laborData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  animationDuration={800}
                >
                  <Cell fill="#10b981" />
                  <Cell fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1} />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            {/* Absolute Centering for Donut Labels */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-4xl font-black text-slate-700 leading-none">{data.dailyWorkHours}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase mt-1 tracking-widest">HRS / DAY</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
