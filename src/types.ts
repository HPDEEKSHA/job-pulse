export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: string;
  skills: string[];
  experience: 'Entry' | 'Mid' | 'Senior' | 'Lead';
  preferredLocation: string;
}

export interface CompanyMetric {
  id: string;
  name: string;
  industry: string[];
  activePostings: number;
  featuredSkills: string[];
  averageSalaries: { role: string; range: string; min: number; max: number }[];
  growthScore: number;
  description: string;
  logoUrl?: string;
  headquarters: string;
}

export interface CareerNode {
  id: string;
  title: string;
  skillsNeeded: string[];
  timeframe: string;
  estimatedSalary: string;
  description: string;
  status: 'locked' | 'current' | 'next' | 'completed';
}

export interface RoadmapResponse {
  skill: string;
  targetRole: string;
  roadmap: CareerNode[];
}

export interface KPIStats {
  totalOpenings: number;
  averageSalary: number;
  topSkillsCount: number;
  companiesHiring: number;
  openingsGrowth: number;
  salaryGrowth: number;
}

export interface RegionalInsight {
  city: string;
  demandScore: number; // 1-100
  averageSalary: number;
  growthIndex: number; // percentage
  topRoles: string[];
}

export interface IndustryTrend {
  year: string;
  AI: number;
  Cloud: number;
  Cyber: number;
  DataScience: number;
  FullStack: number;
  ProductMgmt: number;
}
