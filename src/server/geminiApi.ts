import { GoogleGenAI } from '@google/genai';

function cleanJsonResponse(raw: string): string {
  let cleaned = raw.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(json)?/, '');
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.replace(/```$/, '');
  }
  return cleaned.trim();
}

/**
 * Executes a Gemini 2.5 flash content generation call securely on the server-side.
 */
export async function handleGeminiRequest(action: string, payload: any): Promise<any> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey === '') {
    throw new Error('GEMINI_API_KEY environment variable is not configured.');
  }

  const ai = new GoogleGenAI({ 
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
  let systemInstruction = "You are JobPulse's senior market research agent, specializing in precise, short, actionable career insights and data-driven analysis. Never output markdown block markers.";
  let prompt = '';

  if (action === 'insights') {
    prompt = `Analyze career intelligence for role '${payload.category}' with primary candidate skills: '[${(payload.skills || []).join(', ')}]'. Output a strict JSON structure containing "market_intelligence", "compensation_trends", and "hiring_advice" (all text sentences with high-quality metrics). Do not wrap in markdown \`\`\`json blocks. Use JSON format only:
{
  "market_intelligence": "Paragraph detailing current hiring trends, openings, and technical demand profiles in 2026.",
  "compensation_trends": "Paragraph highlighting salary distribution ranges, regional demand bonuses, and critical negotiation terms.",
  "hiring_advice": "Detailed paragraph with actionable directives for passing competitive code and systems recruitment screenings."
}`;
  } else if (action === 'gap') {
    prompt = `Compare candidate's background '[${(payload.currentSkills || []).join(', ')}]' against job market criteria for '${payload.category}'. Choose exactly three highly critical technical skills missing and three actionable, complex portfolios or system infrastructure construction tasks. No markdown block wraps. Use JSON format:
{
  "skills": ["Critical missing technology/concept A", "Critical missing technology B", "Critical missing technology C"],
  "projects": ["Create a high-scale real-time dashboard featuring...", "Design an end-to-end telemetry sync system with...", "Deploy a secure auto-scaling proxy that..."]
}`;
  } else if (action === 'resume') {
    prompt = `Analyze this resume background: '${payload.resumeText}' for role match '${payload.category}'. Recommend 3 precise line updates citing quantifiable metrics, and write a high-impact professional executive summary. No markdown block wraps. Use JSON format:
{
  "enhancements": ["Update line X with: 'Optimized server pipeline, leading to a 30% reduction in sync latency.'", "Refactor bullet Y to state: 'Designed secure state mechanisms storing 50K+ daily client sessions.'", "Highlight certification: 'Demonstrated proficiency in AWS Cloud systems configuration.'"],
  "summary": "Resilient and analytics-driven professional with specialized experience in building secure, high-availability components. Recognized for introducing telemetry gauges, saving database operations, and refining cross-functional roadmaps."
}`;
  } else if (action === 'roadmap') {
    prompt = `Generate a personalized, progressive 4-phase learning roadmap to master '${payload.category}' starting from current skills: '[${(payload.currentSkills || []).join(', ')}]'. No markdown block wraps. Use JSON format:
{
  "phases": [
    { "title": "Phase 1: Core Architectures", "desc": "Focus on studying foundational rendering mechanisms, state structures, and CSS integrations." },
    { "title": "Phase 2: Database & Backend Routing", "desc": "Build server proxies, understand isolation levels, write indexes, and connect to persistent stores." },
    { "title": "Phase 3: Integration & DevSecOps", "desc": "Learn container packaging, automated telemetry reporting, and secure OAuth connections." },
    { "title": "Phase 4: Senior Systems & AI Optimization", "desc": "Configure cognitive model fine-tuning, implement secure prompt routines, and monitor data bounds." }
  ]
}`;
  } else if (action === 'prediction') {
    prompt = `Provide a real-time future tech demand analysis for: '${payload.sector}' during the 2026-2030 timespan. No markdown block wraps. Use JSON format:
{
  "market_size": "Estimated sector market size (e.g., $145 Billion)",
  "cagr": "Estimated compound growth percent (e.g., 22.4%)",
  "tech": ["Emerging major tech A", "Emerging major tech B", "Emerging major tech C"]
}`;
  } else if (action === 'company-analyze') {
    prompt = `Analyze company details for the enterprise named '${payload.companyName}'. Formulate a highly realistic corporate profile with actual 2026 hiring telemetry, headquarters location, typical job postings volume (integer), primary industry sectors, core tech stack skills (at least 5), representative engineering/design/product salary bands (annual base scale in Indian Rupees (INR) starting with ₹ symbol, plus integer min and max values in INR), description, and growth score (1 to 100 integer). Output a strict JSON structure following this exact schema structure:
{
  "id": "lowercase-hyphenated-slug-id",
  "name": "Official Brand Name",
  "industry": ["Sector A", "Sector B"],
  "activePostings": 45,
  "featuredSkills": ["React", "Typescript", "Node.js", "AWS", "Kubernetes"],
  "averageSalaries": [
    { "role": "Software Engineer", "range": "₹6,00,000 - ₹11,00,000", "min": 600000, "max": 1100000 },
    { "role": "Senior Engineer", "range": "₹18,00,000 - ₹28,00,000", "min": 1800000, "max": 2800000 },
    { "role": "Staff Architect", "range": "₹32,00,000 - ₹48,00,000", "min": 3200000, "max": 4800000 }
  ],
  "growthScore": 85,
  "description": "Comprehensive summary detailing current expanding engineering nodes, hiring profiles, and tech stacks.",
  "headquarters": "City, Country"
}
Ensure the salary range and min/max figures are realistic for tech roles in INR. Return valid JSON only, no markdown wrapping, no text outside the JSON.`;
  } else {
    throw new Error('Unsupported action: ' + action);
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: 'application/json'
    }
  });

  const text = response.text || '';
  return JSON.parse(cleanJsonResponse(text));
}
