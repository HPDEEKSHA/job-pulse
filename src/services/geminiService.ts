import { PREGENERATED_AI_INTELLIGENCE } from '../data/marketData';

export interface AIInsightsResponse {
  market_intelligence: string;
  compensation_trends: string;
  hiring_advice: string;
}

export interface AIGapResponse {
  skills: string[];
  projects: string[];
}

export interface AIResumeResponse {
  enhancements: string[];
  summary: string;
}

export interface AIRoadmapPhase {
  title: string;
  desc: string;
}

export interface AIRoadmapResponse {
  phases: AIRoadmapPhase[];
}

export interface AIPredictionResponse {
  market_size: string;
  cagr: string;
  tech: string[];
}

export const geminiService = {
  // CALLS NODE API PROXY or FALLS BACK SAFELY
  callGemini: async <T>(action: string, payload: any, fallbackData: T): Promise<{ data: T; isMocked: boolean }> => {
    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action, payload }),
      });

      if (!response.ok) {
        throw new Error('API server failed or key missing.');
      }

      const result = await response.json();
      if (result && result.success && result.data) {
        return { data: result.data as T, isMocked: false };
      }
      throw new Error('Malformed server response.');
    } catch (e) {
      console.warn(`Gemini API connection error (${e instanceof Error ? e.message : String(e)}). Falling back to premium pre-generated intelligence.`);
      return { data: fallbackData, isMocked: true };
    }
  },

  getCareerInsights: async (category: string, skills: string[]): Promise<{ data: AIInsightsResponse; isMocked: boolean }> => {
    const fallback = PREGENERATED_AI_INTELLIGENCE[category]?.insights || 
      PREGENERATED_AI_INTELLIGENCE['Software Engineer'].insights;
    
    return geminiService.callGemini<AIInsightsResponse>('insights', { category, skills }, fallback);
  },

  getSkillGapAnalysis: async (category: string, currentSkills: string[]): Promise<{ data: AIGapResponse; isMocked: boolean }> => {
    const fallback = PREGENERATED_AI_INTELLIGENCE[category]?.gap || 
      PREGENERATED_AI_INTELLIGENCE['Software Engineer'].gap;

    return geminiService.callGemini<AIGapResponse>('gap', { category, currentSkills }, fallback);
  },

  getResumeRecommendations: async (category: string, resumeText: string): Promise<{ data: AIResumeResponse; isMocked: boolean }> => {
    const fallback = PREGENERATED_AI_INTELLIGENCE[category]?.resume || 
      PREGENERATED_AI_INTELLIGENCE['Software Engineer'].resume;

    return geminiService.callGemini<AIResumeResponse>('resume', { category, resumeText }, fallback);
  },

  getCareerRoadmap: async (category: string, currentSkills: string[]): Promise<{ data: AIRoadmapResponse; isMocked: boolean }> => {
    const fallback = PREGENERATED_AI_INTELLIGENCE[category]?.roadmap || 
      PREGENERATED_AI_INTELLIGENCE['Software Engineer'].roadmap;

    return geminiService.callGemini<AIRoadmapResponse>('roadmap', { category, currentSkills }, fallback);
  },

  getFutureDemandPrediction: async (sector: string): Promise<{ data: AIPredictionResponse; isMocked: boolean }> => {
    const fallback = PREGENERATED_AI_INTELLIGENCE['Software Engineer']?.prediction;

    return geminiService.callGemini<AIPredictionResponse>('prediction', { sector }, fallback);
  }
};
