import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { handleGeminiRequest } from './src/server/geminiApi';

dotenv.config();

// In-Memory Database for Companies
const seededCompanies = [
  {
    id: 'stripe',
    name: 'Stripe',
    industry: ['Financial Services', 'FinTech', 'SaaS'],
    activePostings: 32,
    featuredSkills: ['Ruby on Rails', 'TypeScript', 'Node.js', 'Go', 'React', 'PCI Compliance'],
    averageSalaries: [
      { role: 'Entry Engineer', range: '₹8,00,000 - ₹12,00,000', min: 800000, max: 1200000 },
      { role: 'Senior Engineer', range: '₹24,00,000 - ₹34,00,000', min: 2400000, max: 3400000 },
      { role: 'Staff Architect', range: '₹40,00,000 - ₹55,00,000', min: 4000000, max: 5500000 }
    ],
    growthScore: 94,
    description: 'Stripe is an internet infrastructure platform for processing payments and managing commercial workflows. Millions of companies—from the world’s largest enterprises to the most ambitious startups—use Stripe to accept payments and grow.',
    headquarters: 'San Francisco, USA'
  },
  {
    id: 'vercel',
    name: 'Vercel',
    industry: ['Cloud Platforms', 'Web Hosting', 'Developer Tooling'],
    activePostings: 18,
    featuredSkills: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Rust', 'Edge Computing'],
    averageSalaries: [
      { role: 'Backend Dev', range: '₹10,00,000 - ₹15,00,000', min: 1000000, max: 1500000 },
      { role: 'Senior Cloud Eng', range: '₹26,00,000 - ₹38,00,000', min: 2600000, max: 3800000 },
      { role: 'Lead Frontend Architect', range: '₹42,00,000 - ₹58,00,000', min: 4200000, max: 5800000 }
    ],
    growthScore: 92,
    description: 'Vercel provides developer infrastructure for hosting frontend applications, optimizing build systems, and deploying global edge server networks seamlessly.',
    headquarters: 'New York, USA'
  },
  {
    id: 'zoho',
    name: 'Zoho',
    industry: ['Enterprise SaaS', 'Business Tools', 'Cloud CRM'],
    activePostings: 145,
    featuredSkills: ['Java', 'C++', 'JavaScript', 'HTML5/CSS3', 'Deluge', 'Database Design'],
    averageSalaries: [
      { role: 'Junior Programmer', range: '₹5,00,000 - ₹8,00,000', min: 500000, max: 800000 },
      { role: 'Senior Product Engineer', range: '₹15,00,000 - ₹24,00,000', min: 1500000, max: 2400000 },
      { role: 'Enterprise Solutions Architect', range: '₹28,00,000 - ₹42,00,000', min: 2800000, max: 4200000 }
    ],
    growthScore: 88,
    description: 'Zoho is a global leader in business software, offering a comprehensive suite of cloud CRM, accounting, and collaborative office productivity platforms.',
    headquarters: 'Chennai, India'
  },
  {
    id: 'infosys',
    name: 'Infosys',
    industry: ['IT Services', 'Digital Transformation', 'Consulting'],
    activePostings: 840,
    featuredSkills: ['Java', 'Python', 'C#', 'SQL', 'React', 'Angular', 'Cloud Migration'],
    averageSalaries: [
      { role: 'Systems Engineer', range: '₹4,00,000 - ₹6,00,000', min: 400000, max: 600000 },
      { role: 'Technology Analyst', range: '₹8,00,000 - ₹12,00,000', min: 800000, max: 1200000 },
      { role: 'Senior Technology Architect', range: '₹18,00,000 - ₹30,00,000', min: 1800000, max: 3000000 }
    ],
    growthScore: 78,
    description: 'Infosys is a global leader in next-generation digital services and consulting, enabling clients across hundreds of countries to navigate their digital transformation.',
    headquarters: 'Bengaluru, India'
  },
  {
    id: 'tcs',
    name: 'TCS',
    industry: ['IT Services', 'Enterprise Software', 'Consulting'],
    activePostings: 1200,
    featuredSkills: ['Java', 'Spring Boot', 'SQL', 'C#', 'JavaScript', 'SAP', 'DevOps'],
    averageSalaries: [
      { role: 'Assistant Systems Engineer', range: '₹3,80,000 - ₹5,50,000', min: 380000, max: 550000 },
      { role: 'I.T. Consultant', range: '₹9,00,000 - ₹14,00,000', min: 900000, max: 1400000 },
      { role: 'Enterprise Program Manager', range: '₹22,00,000 - ₹35,00,000', min: 2200000, max: 3500000 }
    ],
    growthScore: 76,
    description: 'Tata Consultancy Services is a purpose-led transformation partner offering IT services, consulting, and business solutions to global enterprises.',
    headquarters: 'Mumbai, India'
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    industry: ['E-commerce', 'Consumer Tech', 'Retail'],
    activePostings: 48,
    featuredSkills: ['Java', 'Node.js', 'Python', 'React', 'SQL', 'Kafka', 'System Design'],
    averageSalaries: [
      { role: 'Software Engineer - I', range: '₹12,00,000 - ₹18,00,000', min: 1200000, max: 1800000 },
      { role: 'Software Engineer - II', range: '₹22,00,000 - ₹32,00,000', min: 2200000, max: 3200000 },
      { role: 'Principal Architect', range: '₹48,00,000 - ₹72,00,000', min: 4800000, max: 7200000 }
    ],
    growthScore: 91,
    description: 'Flipkart is an Indian e-commerce giant, driving digitized consumer commerce, shipping systems, payments infrastructure, and grocery distribution.',
    headquarters: 'Bengaluru, India'
  }
];

const companiesList = [...seededCompanies];

function fallbackCompanyGenerator(companyName: string) {
  const formattedId = companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return {
    id: formattedId || 'fallback-co',
    name: companyName,
    industry: ['Tech Systems', 'Internet Software', 'SaaS'],
    activePostings: Math.floor(Math.random() * 40) + 12,
    featuredSkills: ['TypeScript', 'React', 'Node.js', 'SQL', 'Cloud Services'],
    averageSalaries: [
      { role: 'Software Engineer', range: '₹8,00,000 - ₹14,00,000', min: 800000, max: 1400000 },
      { role: 'Senior Engineer', range: '₹20,00,000 - ₹32,00,000', min: 2000000, max: 3200000 },
      { role: 'Lead Architect', range: '₹34,00,000 - ₹50,00,000', min: 3400000, max: 5000000 }
    ],
    growthScore: Math.floor(Math.random() * 20) + 75,
    description: `${companyName} is an rising enterprise executing major digital optimizations in 2026, scaling localized engineering centers while formalizing its continuous software release workflows.`,
    headquarters: 'Bengaluru, India'
  };
}

async function startServer() {
  const app = express();
  app.use(express.json());

  const port = process.env.PORT || 3000;

  // Company Search Endpoint
  app.get('/api/company/search', (req, res) => {
    try {
      const q = (req.query.q as string || '').trim().toLowerCase();
      if (!q) {
        return res.json({ companies: companiesList });
      }
      const filtered = companiesList.filter(c => 
        c.name.toLowerCase().includes(q) || 
        c.industry.some(ind => ind.toLowerCase().includes(q)) ||
        c.featuredSkills.some(sk => sk.toLowerCase().includes(q))
      );
      res.json({ companies: filtered });
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: 'Search error' });
    }
  });

  // Company Analyze (Gemini Synthesis) Endpoint
  app.post('/api/company/analyze', async (req, res) => {
    try {
      const { companyName } = req.body;
      if (!companyName || !companyName.trim()) {
        return res.status(400).json({ error: 'Company name is required' });
      }

      const cleanName = companyName.trim();
      
      // See if it is already in the database
      const existing = companiesList.find(c => c.name.toLowerCase() === cleanName.toLowerCase());
      if (existing) {
        return res.json({ company: existing });
      }

      let companyObj: any = null;

      try {
        // Query Gemini
        companyObj = await handleGeminiRequest('company-analyze', { companyName: cleanName });
      } catch (geminiErr) {
        console.warn("Gemini Synthesis failed or key is missing. Using graceful realistic local fallback generation.", geminiErr);
        companyObj = fallbackCompanyGenerator(cleanName);
      }

      // Assert validity & store
      if (companyObj && companyObj.name) {
        // Make sure it matches format
        if (!companyObj.id) {
          companyObj.id = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        }
        companiesList.unshift(companyObj);
        return res.json({ company: companyObj });
      }

      res.status(500).json({ error: 'Unable to synthesize corporate telemetry' });
    } catch (err: any) {
      console.error("Analyze company route error:", err);
      res.status(500).json({ error: err.message || 'Analysis processing error' });
    }
  });

  // Gemini API Route
  app.post('/api/gemini', async (req, res) => {
    try {
      const { action, payload } = req.body;
      const result = await handleGeminiRequest(action, payload);
      res.json({ success: true, data: result });
    } catch (error: any) {
      console.error("Gemini route error:", error);
      res.status(500).json({ success: false, error: error.message || 'Gemini processing error' });
    }
  });

  // Check if we are running in development or production.
  // When running via 'npm run dev', esbuild or vite config compiles this, 
  // and we can dynamically import 'vite' to spin up Vite dev server.
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
    console.log("🚀 JobPulse active in dual fullstack DEVELOPER mode.");
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
    console.log("🚀 JobPulse hosting in fullstack PRODUCTION mode.");
  }

  app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
}

startServer().catch(err => {
  console.error("Failed to start enterprise Express sever:", err);
});