
import React, { useState } from 'react';
import { CropData, Season, WaterLevel } from '../types';
import { CROP_SUGGESTIONS } from '../constants';

interface CropFormProps {
  onSubmit: (data: CropData) => void;
}

const CropForm: React.FC<CropFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<Partial<CropData>>({
    location: '',
    cropType: '',
    seedAmount: 50,
    areaSize: 1,
    season: Season.SPRING,
    durationDays: 90,
    waterAvailability: WaterLevel.MEDIUM,
    dailyWorkHours: 8,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData as CropData);
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-6 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-2">Region / Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            placeholder="e.g. Nashik, Maharashtra"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Crop Type</label>
          <input
            list="crops"
            name="cropType"
            value={formData.cropType}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none"
            placeholder="e.g. Wheat, Paddy"
          />
          <datalist id="crops">
            {CROP_SUGGESTIONS.map(crop => <option key={crop} value={crop} />)}
          </datalist>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Land Area (Acres)</label>
          <input
            type="number"
            name="areaSize"
            value={formData.areaSize}
            onChange={handleChange}
            min="0.1"
            step="0.1"
            required
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Seed Amount (kg)</label>
          <input
            type="number"
            name="seedAmount"
            value={formData.seedAmount}
            onChange={handleChange}
            min="1"
            required
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Duration (Days)</label>
          <input
            type="number"
            name="durationDays"
            value={formData.durationDays}
            onChange={handleChange}
            min="1"
            required
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Season</label>
          <select
            name="season"
            value={formData.season}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
          >
            {Object.values(Season).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Water Availability</label>
          <select
            name="waterAvailability"
            value={formData.waterAvailability}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
          >
            {Object.values(WaterLevel).map(w => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-2">Daily Work Hours</label>
          <input
            type="number"
            name="dailyWorkHours"
            value={formData.dailyWorkHours}
            onChange={handleChange}
            min="1"
            max="24"
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
          />
        </div>
      </div>

      <div className="pt-4">
        <button
          type="submit"
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-emerald-200 transition-all hover:scale-[1.01] active:scale-[0.99]"
        >
          Check Weather & Calculate
        </button>
      </div>
      <p className="text-center text-xs text-slate-400">AI will fetch real-time weather and market rates for your region.</p>
    </form>
  );
};

export default CropForm;
