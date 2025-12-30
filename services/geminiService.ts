
import { GoogleGenAI, Type } from "@google/genai";
import { CropData, AIAnalysis, MarketplaceData } from "../types";

export const getMarketplaceData = async (location: string): Promise<MarketplaceData> => {
  // Fix: Initialize ai inside function to ensure fresh API key context from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `
    Find agricultural marketplace information for farmers in "${location}". 
    Search for:
    1. Nearby seed banks, fertilizer shops, or agricultural equipment stores.
    2. Current trending crops in this region based on recent mandi data.
    3. Active government agricultural schemes or subsidies for farmers in this state.

    Provide the response in JSON format.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          nearbySuppliers: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                type: { type: Type.STRING },
                distance: { type: Type.STRING },
                contact: { type: Type.STRING }
              },
              required: ["name", "type", "distance"]
            }
          },
          trendingCrops: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                priceTrend: { type: Type.STRING },
                demand: { type: Type.STRING, enum: ["High", "Medium", "Low"] }
              },
              required: ["name", "priceTrend", "demand"]
            }
          },
          governmentSchemes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                link: { type: Type.STRING }
              },
              required: ["title", "description", "link"]
            }
          }
        },
        required: ["nearbySuppliers", "trendingCrops", "governmentSchemes"]
      }
    }
  });

  return JSON.parse(response.text) as MarketplaceData;
};

export const analyzeCropData = async (data: CropData): Promise<AIAnalysis> => {
  // Fix: Initialize ai inside function to ensure fresh API key context from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `
    Act as an expert Indian agricultural scientist and financial market analyst. 
    
    Task 1: Search for the current weather and 7-day forecast for "${data.location}".
    
    Task 2: Search for the CURRENT and HISTORICAL local market prices (mandi rates) for "${data.cropType}" in or near "${data.location}" over the last 6 months. 
    Look for data from APMC mandis (Agmarknet or similar sources).
    
    Task 3: Perform a Market Prediction analysis. Based on current supply-demand, weather patterns, and government policy (MSP, export/import), predict the price trend for "${data.cropType}" for the next 3 months.

    Task 4: Analyze the following crop plan:
    - Crop Type: ${data.cropType}
    - Location: ${data.location}
    - Land Area: ${data.areaSize} acres
    - Season: ${data.season}
    - Daily Work Hours: ${data.dailyWorkHours} hours/day (User current plan)

    Task 5: Labor Optimization. 
    Recommend the IDEAL number of daily work hours for a farm of this size and crop type. Explain why this is better than the user's current ${data.dailyWorkHours} hours if it differs. Consider phases like sowing, weeding, and harvesting.

    Task 6: Suggest a scientifically sound crop rotation plan for soil health.

    IMPORTANT: Use actual searched market rates to calculate profit. If suitability < 70 or loss > 25%, provide a "suggestedAlternative".
    
    Output in JSON format.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suitabilityScore: { type: Type.NUMBER },
          calculatedProfit: { type: Type.NUMBER },
          calculatedLossRate: { type: Type.NUMBER },
          weather: {
            type: Type.OBJECT,
            properties: {
              currentTemp: { type: Type.STRING },
              condition: { type: Type.STRING },
              humidity: { type: Type.STRING },
              expectedRainfall: { type: Type.STRING },
              forecastSummary: { type: Type.STRING },
            },
            required: ["currentTemp", "condition", "humidity", "expectedRainfall", "forecastSummary"],
          },
          marketPriceInfo: {
            type: Type.OBJECT,
            properties: {
              currentRate: { type: Type.STRING },
              trend: { type: Type.STRING, enum: ['up', 'down', 'stable'] },
              lastUpdated: { type: Type.STRING },
              sourceMandi: { type: Type.STRING },
              historicalData: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    period: { type: Type.STRING },
                    price: { type: Type.NUMBER }
                  },
                  required: ["period", "price"]
                }
              },
              futurePrediction: {
                type: Type.OBJECT,
                properties: {
                  outlook: { type: Type.STRING },
                  forecastedRate: { type: Type.STRING },
                  confidenceScore: { type: Type.NUMBER },
                  marketFactors: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["outlook", "forecastedRate", "confidenceScore", "marketFactors"]
              }
            },
            required: ["currentRate", "trend", "lastUpdated", "sourceMandi", "historicalData", "futurePrediction"]
          },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
          riskAnalysis: { type: Type.STRING },
          optimizationTips: { type: Type.ARRAY, items: { type: Type.STRING } },
          waterEfficiencyPlan: { type: Type.STRING },
          projectedOutcome: { type: Type.STRING },
          laborRecommendation: {
            type: Type.OBJECT,
            properties: {
              hoursPerDay: { type: Type.NUMBER, description: "Ideal labor hours per day for this farm" },
              reasoning: { type: Type.STRING, description: "Scientific reason for this specific duration" },
              impactOnYield: { type: Type.STRING, description: "How this affects crop quality/yield" },
              optimalSchedule: { type: Type.STRING, description: "When to work during the day for best results" }
            },
            required: ["hoursPerDay", "reasoning", "impactOnYield", "optimalSchedule"]
          },
          rotationPlan: {
            type: Type.OBJECT,
            properties: {
              nextCrop: { type: Type.STRING },
              benefits: { type: Type.STRING },
              idealSeason: { type: Type.STRING },
              soilImpact: { type: Type.STRING }
            },
            required: ["nextCrop", "benefits", "idealSeason", "soilImpact"]
          },
          suggestedAlternative: {
            type: Type.OBJECT,
            properties: {
              cropType: { type: Type.STRING },
              reason: { type: Type.STRING },
              estimatedProfitBoost: { type: Type.NUMBER },
              riskReduction: { type: Type.NUMBER },
            },
            required: ["cropType", "reason", "estimatedProfitBoost", "riskReduction"]
          }
        },
        required: ["suitabilityScore", "calculatedProfit", "calculatedLossRate", "weather", "marketPriceInfo", "recommendations", "riskAnalysis", "optimizationTips", "waterEfficiencyPlan", "projectedOutcome", "rotationPlan", "laborRecommendation"]
      },
    },
  });

  const analysis = JSON.parse(response.text) as AIAnalysis;
  
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (chunks) {
    analysis.sources = chunks
      .filter(c => c.web)
      .map(c => ({ title: c.web!.title, uri: c.web!.uri }));
  }

  return analysis;
};
