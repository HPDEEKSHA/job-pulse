export interface SalaryInfo {
  entry: number;
  mid: number;
  senior: number;
  lead: number;
}

export interface SkillDemand {
  name: string;
  percentage: number;
}

export interface RegionInfo {
  name: string;
  demandScore: number;
  avgSalary: number;
  growthIndex: number;
}

export interface MarketTrend {
  category: string;
  data: { year: string; openings: number; salary: number }[];
}

export interface CompanyTrend {
  name: string;
  sector: string;
  hiringVolume: 'High' | 'Medium' | 'Low';
  openings: number;
  logo: string;
}

export interface StaticCategoryData {
  title: string;
  description: string;
  openings: number;
  avgSalary: number;
  skillsCount: number;
  companiesCount: number;
  salary: SalaryInfo;
  skills: SkillDemand[];
  regions: RegionInfo[];
  industryGrowth: { year: string; score: number }[];
  companies: CompanyTrend[];
}

export const JOB_CATEGORIES = [
  'Software Engineer',
  'Data Scientist',
  'AI Engineer',
  'DevOps Engineer',
  'Product Manager',
  'Cyber Security Engineer'
];

export const REGIONS = [
  'Bengaluru',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Mumbai',
  'Delhi NCR'
];

export const MARKET_DATA_SET: Record<string, StaticCategoryData> = {
  'Software Engineer': {
    title: 'Software Engineer',
    description: 'Specialists in building high-performance scalable web applications, client solutions, and systemic algorithms.',
    openings: 14230,
    avgSalary: 950000,
    skillsCount: 180,
    companiesCount: 450,
    salary: {
      entry: 550000,
      mid: 950000,
      senior: 1650000,
      lead: 2400000
    },
    skills: [
      { name: 'React', percentage: 90 },
      { name: 'Node.js', percentage: 85 },
      { name: 'SQL', percentage: 80 },
      { name: 'Java', percentage: 75 },
      { name: 'Python', percentage: 70 },
      { name: 'AWS', percentage: 65 },
      { name: 'Docker', percentage: 60 }
    ],
    regions: [
      { name: 'Bengaluru', demandScore: 95, avgSalary: 1100000, growthIndex: 88 },
      { name: 'Hyderabad', demandScore: 88, avgSalary: 980000, growthIndex: 85 },
      { name: 'Pune', demandScore: 82, avgSalary: 900000, growthIndex: 82 },
      { name: 'Chennai', demandScore: 78, avgSalary: 850000, growthIndex: 78 },
      { name: 'Mumbai', demandScore: 85, avgSalary: 1000000, growthIndex: 84 },
      { name: 'Delhi NCR', demandScore: 80, avgSalary: 920000, growthIndex: 80 }
    ],
    industryGrowth: [
      { year: '2023', score: 70 },
      { year: '2024', score: 75 },
      { year: '2025', score: 84 },
      { year: '2026', score: 92 }
    ],
    companies: [
      { name: 'Infosys', sector: 'IT Services', hiringVolume: 'High', openings: 1200, logo: '🏢' },
      { name: 'TCS', sector: 'Consulting', hiringVolume: 'High', openings: 1500, logo: '🌐' },
      { name: 'Razorpay', sector: 'FinTech', hiringVolume: 'Medium', openings: 140, logo: '💳' },
      { name: 'Zomato', sector: 'Consumer Tech', hiringVolume: 'Medium', openings: 85, logo: '🍕' }
    ]
  },
  'Data Scientist': {
    title: 'Data Scientist',
    description: 'Analytical experts utilizing statistical techniques, data mining, and machine learning to drive actionable commercial insights.',
    openings: 8450,
    avgSalary: 1250000,
    skillsCount: 110,
    companiesCount: 280,
    salary: {
      entry: 700000,
      mid: 1250000,
      senior: 1950000,
      lead: 2800000
    },
    skills: [
      { name: 'Python', percentage: 95 },
      { name: 'SQL', percentage: 90 },
      { name: 'Machine Learning', percentage: 88 },
      { name: 'AWS', percentage: 75 },
      { name: 'Docker', percentage: 64 },
      { name: 'Kubernetes', percentage: 50 },
      { name: 'React', percentage: 35 }
    ],
    regions: [
      { name: 'Bengaluru', demandScore: 94, avgSalary: 1400000, growthIndex: 91 },
      { name: 'Hyderabad', demandScore: 86, avgSalary: 1280000, growthIndex: 87 },
      { name: 'Mumbai', demandScore: 89, avgSalary: 1350000, growthIndex: 89 },
      { name: 'Delhi NCR', demandScore: 82, avgSalary: 1200000, growthIndex: 83 },
      { name: 'Pune', demandScore: 78, avgSalary: 1150000, growthIndex: 81 },
      { name: 'Chennai', demandScore: 75, avgSalary: 1100000, growthIndex: 79 }
    ],
    industryGrowth: [
      { year: '2023', score: 65 },
      { year: '2024', score: 74 },
      { year: '2025', score: 85 },
      { year: '2026', score: 96 }
    ],
    companies: [
      { name: 'Fractal Analytics', sector: 'Data Analytics', hiringVolume: 'High', openings: 320, logo: '📊' },
      { name: 'Mu Sigma', sector: 'Decision Sciences', hiringVolume: 'High', openings: 450, logo: '📈' },
      { name: 'Flipkart', sector: 'E-commerce', hiringVolume: 'Medium', openings: 90, logo: '🛍️' },
      { name: 'Paytm', sector: 'FinTech', hiringVolume: 'Medium', openings: 75, logo: '📲' }
    ]
  },
  'AI Engineer': {
    title: 'AI Engineer',
    description: 'Pioneers building modern cognitive applications, integrating LLMs, model fine-tuning, and neural network pipelines.',
    openings: 12847,
    avgSalary: 1650000,
    skillsCount: 120,
    companiesCount: 342,
    salary: {
      entry: 900000,
      mid: 1654030,
      senior: 2600000,
      lead: 3800000
    },
    skills: [
      { name: 'AI', percentage: 98 },
      { name: 'Python', percentage: 96 },
      { name: 'Machine Learning', percentage: 92 },
      { name: 'Kubernetes', percentage: 80 },
      { name: 'AWS', percentage: 78 },
      { name: 'Docker', percentage: 75 },
      { name: 'Node.js', percentage: 65 }
    ],
    regions: [
      { name: 'Bengaluru', demandScore: 98, avgSalary: 1850000, growthIndex: 96 },
      { name: 'Hyderabad', demandScore: 92, avgSalary: 1680000, growthIndex: 92 },
      { name: 'Pune', demandScore: 84, avgSalary: 1520000, growthIndex: 89 },
      { name: 'Mumbai', demandScore: 88, avgSalary: 1600000, growthIndex: 90 },
      { name: 'Delhi NCR', demandScore: 85, avgSalary: 1550000, growthIndex: 88 },
      { name: 'Chennai', demandScore: 80, avgSalary: 1480000, growthIndex: 84 }
    ],
    industryGrowth: [
      { year: '2023', score: 60 },
      { year: '2024', score: 80 },
      { year: '2025', score: 110 },
      { year: '2026', score: 145 }
    ],
    companies: [
      { name: 'Ola Krutrim', sector: 'Generative AI', hiringVolume: 'High', openings: 150, logo: '🧠' },
      { name: 'Tech Mahindra', sector: 'Enterprise AI', hiringVolume: 'High', openings: 600, logo: '⚙️' },
      { name: 'Swiggy', sector: 'Consumer Delivery', hiringVolume: 'Medium', openings: 45, logo: '🛵' },
      { name: 'Nvidia India', sector: 'Silicon & AI Hardware', hiringVolume: 'Medium', openings: 110, logo: '📉' }
    ]
  },
  'DevOps Engineer': {
    title: 'DevOps Engineer',
    description: 'Infrastructure masterminds managing continuous integration, cloud orchestration, telemetry pipelines, and site reliability.',
    openings: 9120,
    avgSalary: 1150000,
    skillsCount: 140,
    companiesCount: 390,
    salary: {
      entry: 600000,
      mid: 1150000,
      senior: 1800000,
      lead: 2500000
    },
    skills: [
      { name: 'AWS', percentage: 95 },
      { name: 'Docker', percentage: 92 },
      { name: 'Kubernetes', percentage: 88 },
      { name: 'Node.js', percentage: 80 },
      { name: 'SQL', percentage: 75 },
      { name: 'Python', percentage: 72 },
      { name: 'Java', percentage: 60 }
    ],
    regions: [
      { name: 'Bengaluru', demandScore: 93, avgSalary: 1250000, growthIndex: 87 },
      { name: 'Hyderabad', demandScore: 89, avgSalary: 1180000, growthIndex: 86 },
      { name: 'Pune', demandScore: 86, avgSalary: 1120000, growthIndex: 84 },
      { name: 'Chennai', demandScore: 82, avgSalary: 1050000, growthIndex: 81 },
      { name: 'Mumbai', demandScore: 84, avgSalary: 1100000, growthIndex: 82 },
      { name: 'Delhi NCR', demandScore: 83, avgSalary: 1080000, growthIndex: 83 }
    ],
    industryGrowth: [
      { year: '2023', score: 72 },
      { year: '2024', score: 78 },
      { year: '2025', score: 86 },
      { year: '2026', score: 94 }
    ],
    companies: [
      { name: 'Wipro', sector: 'IT Services', hiringVolume: 'High', openings: 850, logo: '🌐' },
      { name: 'Cognizant', sector: 'Systems Consulting', hiringVolume: 'High', openings: 920, logo: '⚙️' },
      { name: 'MakeMyTrip', sector: 'Travel Tech', hiringVolume: 'Medium', openings: 65, logo: '✈️' },
      { name: 'PhonePe', sector: 'FinTech Mobile', hiringVolume: 'Medium', openings: 80, logo: '💼' }
    ]
  },
  'Product Manager': {
    title: 'Product Manager',
    description: 'Visionaries standardizing functional priorities, cross-functional roadmaps, user growth loops, and visual telemetry analysis.',
    openings: 5120,
    avgSalary: 1450000,
    skillsCount: 95,
    companiesCount: 210,
    salary: {
      entry: 800000,
      mid: 1450000,
      senior: 2200000,
      lead: 3200000
    },
    skills: [
      { name: 'SQL', percentage: 85 },
      { name: 'React', percentage: 50 },
      { name: 'Python', percentage: 45 },
      { name: 'Node.js', percentage: 40 },
      { name: 'AWS', percentage: 38 },
      { name: 'AI', percentage: 70 },
      { name: 'Java', percentage: 20 }
    ],
    regions: [
      { name: 'Bengaluru', demandScore: 96, avgSalary: 1650000, growthIndex: 92 },
      { name: 'Mumbai', demandScore: 92, avgSalary: 1550000, growthIndex: 88 },
      { name: 'Delhi NCR', demandScore: 88, avgSalary: 1450000, growthIndex: 85 },
      { name: 'Hyderabad', demandScore: 84, avgSalary: 1380000, growthIndex: 83 },
      { name: 'Pune', demandScore: 78, avgSalary: 1300000, growthIndex: 80 },
      { name: 'Chennai', demandScore: 75, avgSalary: 1250000, growthIndex: 77 }
    ],
    industryGrowth: [
      { year: '2023', score: 68 },
      { year: '2024', score: 72 },
      { year: '2025', score: 81 },
      { year: '2026', score: 89 }
    ],
    companies: [
      { name: 'Myntra', sector: 'Fashion E-commerce', hiringVolume: 'Medium', openings: 45, logo: '👗' },
      { name: 'Cred', sector: 'Premium Finance', hiringVolume: 'Low', openings: 15, logo: '💳' },
      { name: 'Jio Platforms', sector: 'Telecom & Consumer Tech', hiringVolume: 'High', openings: 190, logo: '📱' },
      { name: 'Urban Company', sector: 'Home Services', hiringVolume: 'Medium', openings: 28, logo: '🏠' }
    ]
  },
  'Cyber Security Engineer': {
    title: 'Cyber Security Engineer',
    description: 'Security guardians enforcing cryptology standards, access bounds, vulnerability metrics, and network defensive grids.',
    openings: 6710,
    avgSalary: 1100000,
    skillsCount: 132,
    companiesCount: 260,
    salary: {
      entry: 580000,
      mid: 1100000,
      senior: 1750000,
      lead: 2450000
    },
    skills: [
      { name: 'SQL', percentage: 88 },
      { name: 'Python', percentage: 84 },
      { name: 'Docker', percentage: 78 },
      { name: 'AWS', percentage: 75 },
      { name: 'Java', percentage: 70 },
      { name: 'Kubernetes', percentage: 65 },
      { name: 'AI', percentage: 55 }
    ],
    regions: [
      { name: 'Bengaluru', demandScore: 91, avgSalary: 1200000, growthIndex: 86 },
      { name: 'Hyderabad', demandScore: 88, avgSalary: 1150000, growthIndex: 85 },
      { name: 'Delhi NCR', demandScore: 87, avgSalary: 1120000, growthIndex: 84 },
      { name: 'Mumbai', demandScore: 85, avgSalary: 1100000, growthIndex: 82 },
      { name: 'Pune', demandScore: 80, avgSalary: 1020000, growthIndex: 79 },
      { name: 'Chennai', demandScore: 78, avgSalary: 980000, growthIndex: 77 }
    ],
    industryGrowth: [
      { year: '2023', score: 75 },
      { year: '2024', score: 82 },
      { year: '2025', score: 90 },
      { year: '2026', score: 104 }
    ],
    companies: [
      { name: 'Quick Heal', sector: 'Antivirus & Security', hiringVolume: 'High', openings: 140, logo: '🛡️' },
      { name: 'HCLTech', sector: 'Enterprise Systems', hiringVolume: 'High', openings: 450, logo: '🌐' },
      { name: 'Securonix', sector: 'Cyber Sec SaaS', hiringVolume: 'Medium', openings: 55, logo: '⚙️' },
      { name: 'ICICI Bank', sector: 'Banking & Securities', hiringVolume: 'High', openings: 180, logo: '🏦' }
    ]
  }
};

export const GLOBAL_SUMMARY = {
  totalOpenings: 12847,
  avgSalary: 1054030,
  topSkillsIdentified: 120,
  companiesHiring: 342
};

export const PREGENERATED_AI_INTELLIGENCE: Record<string, Record<string, any>> = {
  'Software Engineer': {
    insights: {
      market_intelligence: "Full stack engineering is seeing rapid consolidation. Web applications now universally require micro-frontend architectures combined with highly performant server-side rendering (SSR) frameworks. System design emphasizing modular components, serverless database connectivity, and efficient indexing has become a standard interview expectation.",
      compensation_trends: "Senior engineering candidates with competence in system migration, Kubernetes mesh management, and server routing command a 35% premium in Bengaluru and Hyderabad compared to purely client-focused roles.",
      hiring_advice: "Focus on presenting end-to-end web ownership in portfolios. Highlight complex migration projects, load optimization metrics (e.g. cumulative layout shifts, SEO indices), and infrastructure scaling instead of basic CRUD apps."
    },
    gap: {
      skills: ["System Design & Deep Caching", "GraphQL & Complex Realtime APIs", "Docker/CD Configuration"],
      projects: [
        "Create an offline-first workspace platform featuring visual sync logs, WebSocket updates, and automatic conflict resolution state management.",
        "Construct a streaming telemetry processor that takes massive user interactions and updates dynamic React charts with direct canvas-rendered logs.",
        "Develop an API Proxy with token buckets, rate limiting, and lazy Redis backend database queries."
      ]
    },
    resume: {
      enhancements: [
        "Replace passive statements ('Worked on React backend') with metricated business-driven sentences ('Configured client load-time pipelines using Vite micro-bundling, reducing paint time by 42%').",
        "Introduce visual performance telemetry into your technical highlights section — reference specific coverage rates, code quality standards, or audit metrics.",
        "Emphasize scalable database integrations — cite connection pooling, index optimizations, or Redis caching layers you integrated into production."
      ],
      summary: "High-performance Software Engineer with a proven history of designing lightweight React interfaces and resilient Node.js microservices. Recognized for configuring optimized build scripts, leading system migrations, and standardizing high-accuracy client data visualizers in high-load production environments."
    },
    roadmap: {
      phases: [
        { title: "Functional Architecture & Rendering", desc: "Master reactive design systems, CSS isolation, state-reconciliation, performance profiling guidelines, and bundle splitting mechanics." },
        { title: "Scalable API & Intermediate Databases", desc: "Build highly robust Node.js proxies, design clean Postgres schemas, evaluate relational constraints vs Document stores, and engineer robust connection pools." },
        { title: "Infrastructure & Platform Deployment", desc: "Design Docker multi-stage builds, execute Kubernetes deployments, optimize content delivery pipelines, and capture cloud logger telemetry." },
        { title: "Advanced Architecture & Systems", desc: "Study system replication, distributed caches, serverless computing patterns, and advanced network security layers." }
      ]
    },
    prediction: {
      market_size: "$400 Billion",
      cagr: "11.2%",
      tech: ["Vite Micro-Federations", "React Server Components Core", "WebAssembly High Performance Modules"]
    }
  },
  'AI Engineer': {
    insights: {
      market_intelligence: "AI Engineering has quickly transitioned from basic API wrapping to specialized model customization. Demand has spiked for professionals who can parse and execute Retrieval-Augmented Generation (RAG) indices, fine-tune open weights models (e.g. Llama-3, Gemma), and configure guardrails around cognitive prompts.",
      compensation_trends: "The average starting compensation for AI Engineers is currently ₹9,00,000, and scales extremely high (upwards of ₹38,00,000) for Lead roles with strong neural routing and vector database experience.",
      hiring_advice: "Deploy and host your own customized model pipelines. Demonstrate clear benchmarks comparing latency, token costs, and precision metrics across different generative architectures."
    },
    gap: {
      skills: ["Vector DBs (Pinecone, PGVector)", "Fine-Tuning (LoRA, QLoRA)", "RAG (Retrieval Augmented Generation) Pipelines"],
      projects: [
        "Build a semantic document synthesizer that parses large academic PDFs, indexes vector representations in real-time, and uses local LLM prompts to answer questions.",
        "Formulate a routing agent capable of performing multiple API tool calls, scraping Google Search dynamically, and self-correcting output format errors.",
        "Implement a custom fine-tuning script using Llama-recipes to specialized customer support domains."
      ]
    },
    resume: {
      enhancements: [
        "Include concrete token conservation metrics ('Implemented context compression models, reducing LLM API billing by 38% while retaining 96% accuracy').",
        "Add visual pipeline specifications in your projects section — mention exact model names (e.g., Llama-3, gemini-2.5-flash), embeddings models, and chunking parameters.",
        "Highlight evaluation frameworks — show how you build unit test suites for prompts, measuring hallucination frequencies and latency distributions."
      ],
      summary: "AI systems engineer with deep expertise in optimizing inference structures, building reliable semantic retrievers, and designing multi-agent orchestration layers. Proficient in pipeline optimization, vector search indexing, and establishing robust prompt evaluation suites."
    },
    roadmap: {
      phases: [
        { title: "Foundations & Data Engineering", desc: "Master NumPy, Pandas, core statistical concepts, and learn to curate, clean, and analyze high-volume dataset inputs." },
        { title: "Deep Learning & Neural Architectures", desc: "Build custom multi-layer perceptrons, master PyTorch neural training loops, learning backpropagation, and evaluate model losses." },
        { title: "Large Language Models & Orchestration", desc: "Master @google/genai SDK implementations, set up semantic vector stores, construct sophisticated RAG indexes, and deploy LangChain agents." },
        { title: "Inference Scaling & Edge AI", desc: "Configure model quantizations, set up Triton Inference servers, optimize custom token pipelines, and integrate AI capabilities into edge systems." }
      ]
    },
    prediction: {
      market_size: "$180 Billion",
      cagr: "38.6%",
      tech: ["Multi-Agent Autonomy Platforms", "Real-time Vector Query Transformers", "Client-Side High Performance WASM Inference"]
    }
  }
};

// Fill matching structure for categories that don't have detailed overrides
for (const cat of JOB_CATEGORIES) {
  if (!PREGENERATED_AI_INTELLIGENCE[cat]) {
    PREGENERATED_AI_INTELLIGENCE[cat] = {
      insights: {
        market_intelligence: `The market for ${cat} is rapidly expanding in key technology hubs. Organizations are increasingly looking for professionals with cross-functional competencies, particularly focusing on cloud operations, data encryption, and automation scripts.`,
        compensation_trends: `Average salaries for mid-level roles now average ₹11L to ₹15L, with top-tier talent commanding significant premiums based on specific cloud platform and architecture certifications.`,
        hiring_advice: `Highlight specialized case studies in your resume. Clearly define the business problem, your architectural solution, and quantified metrics of success (e.g. costs saved, speed increases).`
      },
      gap: {
        skills: ["Advanced Platform Architecture", "Automation & CI-CD Pipelines", "Telemetry Monitoring & Visual Dashboarding"],
        projects: [
          `Design and deploy an enterprise-grade telemetry processor and visual monitoring workspace tailored for ${cat} use cases.`,
          "Build an automated compliance auditor script that crawls active cloud cloud environments and reports security vulnerabilities.",
          "Develop an optimized, fully persistent administrative board using clean data tables and dynamic metrics."
        ]
      },
      resume: {
        enhancements: [
          `Quantify your individual contributions ('Led infrastructural improvements that improved system reliability by 24%')`,
          `Detail exact technical credentials and platform knowledge associated with ${cat}.`,
          `Highlight experience collaborating across multiple teams and presenting visual reports to leadership.`
        ],
        summary: `Seasoned professional specializing in ${cat}. Proven history of deploying robust systems, managing high-priority datasets, and utilizing state-of-the-art AI tooling to refine business execution.`
      },
      roadmap: {
        phases: [
          { title: "Core Fundamentals & Systems", desc: `Develop strong technical fundamentals in software methodologies, structural analysis, and core tools associated with ${cat}.` },
          { title: "Enterprise Applications & Interactivity", desc: "Learn to build scalable, interactive applications, master advanced state management, and integrate web sockets." },
          { title: "Cloud Integration & Scalable Deployment", desc: "Deploy assets to secure, high-availability server infrastructures using modern containers and continuous integration." },
          { title: "AI-Powered Optimization & Senior Strategy", desc: "Implement AI recommendation engines, generate real-time visual telemetry, and direct system-wide architectural updates." }
        ]
      },
      prediction: {
        market_size: "$120 Billion",
        cagr: "14.5%",
        tech: ["Federated Computing Grids", "AI-Powered Autonomic Security Patching", "Automated Policy-As-Code Orchestrators"]
      }
    };
  }
}
