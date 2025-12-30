
export enum Season {
  SPRING = 'Spring/Rabi',
  SUMMER = 'Summer/Zaid',
  AUTUMN = 'Autumn',
  WINTER = 'Winter/Kharif'
}

export enum WaterLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export type AppView = 'planner' | 'history' | 'marketplace';

export interface WeatherInfo {
  currentTemp: string;
  condition: string;
  humidity: string;
  expectedRainfall: string;
  forecastSummary: string;
}

export interface SuggestedAlternative {
  cropType: string;
  reason: string;
  estimatedProfitBoost: number;
  riskReduction: number;
}

export interface RotationRecommendation {
  nextCrop: string;
  benefits: string;
  idealSeason: string;
  soilImpact: string;
}

export interface PricePoint {
  period: string;
  price: number;
}

export interface LaborRecommendation {
  hoursPerDay: number;
  reasoning: string;
  impactOnYield: string;
  optimalSchedule: string;
}

export interface MarketPriceInfo {
  currentRate: string;
  trend: 'up' | 'down' | 'stable';
  lastUpdated: string;
  sourceMandi: string;
  historicalData: PricePoint[];
  futurePrediction: {
    outlook: string;
    forecastedRate: string;
    confidenceScore: number;
    marketFactors: string[];
  };
}

export interface CropData {
  location: string;
  cropType: string;
  seedAmount: number; // in kg
  areaSize: number; // in acres
  season: Season;
  durationDays: number;
  waterAvailability: WaterLevel;
  dailyWorkHours: number;
}

export interface AIAnalysis {
  suitabilityScore: number;
  calculatedProfit: number; // In INR
  calculatedLossRate: number; // Percentage
  weather: WeatherInfo;
  marketPriceInfo: MarketPriceInfo;
  recommendations: string[];
  riskAnalysis: string;
  optimizationTips: string[];
  waterEfficiencyPlan: string;
  projectedOutcome: string;
  suggestedAlternative?: SuggestedAlternative;
  rotationPlan: RotationRecommendation;
  laborRecommendation: LaborRecommendation;
  sources?: { title: string; uri: string }[];
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  data: CropData;
  analysis: AIAnalysis;
}

export interface MarketplaceData {
  nearbySuppliers: {
    name: string;
    type: string;
    distance: string;
    contact?: string;
  }[];
  trendingCrops: {
    name: string;
    priceTrend: string;
    demand: 'High' | 'Medium' | 'Low';
  }[];
  governmentSchemes: {
    title: string;
    description: string;
    link: string;
  }[];
}
