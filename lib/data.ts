// lib/data.ts — All hardcoded mock data for the EC Youth Information Portal demo

export const STATS = {
  jobsAvailable: 1204,
  bursaries: 305,
  activeGrants: 50,
  activeUsers: 12482,
  avgReadiness: 74,
};

export const USER_PROFILE = {
  name: 'Thando Mthembu',
  location: 'East London',
  readinessScore: 65,
  skills: ['Python', 'Leadership', 'Design', 'Agri-Processing'],
  aspirations: ['Entrepreneurship', 'Tech', 'Impact'],
  achievements: 12,
  growth: '+8%',
};

export const OPPORTUNITIES = [
  {
    id: 1,
    title: 'Junior Developer',
    company: 'ELIDZ Tech Hub',
    type: 'Job',
    location: 'East London',
    salary: 'R18,000/month',
    matchScore: 85,
    skills: ['Python', 'JavaScript'],
    deadline: '15 Dec 2025',
    upskill: { course: 'Complete React Basics', boost: 10 },
  },
  {
    id: 2,
    title: 'Agri-Processing Intern',
    company: 'ELIDZ Agripark',
    type: 'Internship',
    location: 'East London',
    salary: 'R8,000/month',
    matchScore: 92,
    skills: ['Agri-Processing', 'Leadership'],
    deadline: '20 Dec 2025',
    upskill: { course: 'Food Safety Certificate', boost: 5 },
  },
  {
    id: 3,
    title: 'Welder Level 2',
    company: 'Mercedes-Benz SA',
    type: 'Apprenticeship',
    location: 'East London',
    salary: 'R12,000/month',
    matchScore: 78,
    skills: ['Welding', 'Technical'],
    deadline: '10 Jan 2026',
    upskill: { course: 'Welding Safety Module', boost: 12 },
  },
  {
    id: 4,
    title: 'Digital Marketing Trainee',
    company: 'Shoprite Eastern Cape',
    type: 'Training',
    location: 'East London',
    salary: 'Stipend + Certificate',
    matchScore: 70,
    skills: ['Marketing', 'Design'],
    deadline: '30 Dec 2025',
    upskill: { course: 'Google Ads Fundamentals', boost: 15 },
  },
];

export const BURSARIES = [
  { id: 1, title: 'Sasol Bursary', field: 'Engineering', value: 'Full tuition + stipend', deadline: '31 Jan 2026' },
  { id: 2, title: 'Allan Gray Orbis Fellowship', field: 'Business', value: 'R150,000/year', deadline: '15 Feb 2026' },
  { id: 3, title: 'Aboretum Trust Bursary', field: 'Agriculture', value: 'R80,000/year', deadline: '28 Feb 2026' },
];

export const GRANTS = [
  { id: 1, title: 'ELIDZ Agripark Grant', amount: 'Up to R500,000', focus: 'Agri-processing startups', deadline: '15 Jan 2026' },
  { id: 2, title: 'NYDA Grant', amount: 'Up to R100,000', focus: 'Youth-owned businesses', deadline: '31 Dec 2025' },
  { id: 3, title: 'SAB Foundation Social Innovation', amount: 'R1,000,000', focus: 'Social enterprises', deadline: '28 Feb 2026' },
];

export const UPSKILL_PATHS = [
  { skill: 'Python for AI', progress: 65, lessons: 12 },
  { skill: 'Digital Marketing', progress: 45, lessons: 8 },
  { skill: 'Leadership Fundamentals', progress: 80, lessons: 6 },
  { skill: 'Welding Safety', progress: 20, lessons: 4 },
];

export const VENTURES = [
  {
    id: 1,
    name: 'Urban Greens',
    tagline: 'Vertical farming for township food security',
    stage: 'Idea',
    team: 2,
    funding: 'R250K sought',
    canvas: {
      problem: 'Food insecurity in urban townships',
      solution: 'Vertical hydroponic farms in shipping containers',
      segments: 'Township communities, Restaurants',
      channels: 'Direct sales, Spaza shops',
      revenue: 'Vegetable sales, Farm tours',
      costs: 'Setup R150K, Monthly R8K',
    },
  },
  {
    id: 2,
    name: 'SkillSwap EC',
    tagline: 'Peer-to-peer skill exchange platform',
    stage: 'MVP',
    team: 4,
    funding: 'R500K raised',
    canvas: {
      problem: 'Skills gap and unemployment',
      solution: 'App connecting skilled youth with learners',
      segments: 'Students, Unemployed youth',
      channels: 'WhatsApp, Community centers',
      revenue: 'Subscription, Commission',
      costs: 'Server R2K/mo, Team R20K/mo',
    },
  },
];

export const MATCHED_FUNDING = [
  { id: 1, title: 'ELIDZ Agripark Grant', match: 95, amount: 'R500,000', focus: 'Urban farming' },
  { id: 2, title: 'NYDA Youth Grant', match: 88, amount: 'R100,000', focus: 'Youth startups' },
  { id: 3, title: 'IDC Green Fund', match: 82, amount: 'R2,000,000', focus: 'Sustainable agriculture' },
];

export const CHOMI_ADVICE = [
  {
    id: 1,
    question: 'How do I deal with rejection after job applications?',
    author: 'Anonymous',
    responses: 8,
    helpful: 42,
    topAnswer: '"Every rejection is redirection. Ask for feedback, improve, and try again. Your time will come." - Zandile M.',
  },
  {
    id: 2,
    question: 'Balancing side hustle with mental health',
    author: 'Anonymous',
    responses: 5,
    helpful: 31,
    topAnswer: '"Set boundaries. Your hustle means nothing if you burn out. Rest is productive." - Thabo K.',
  },
  {
    id: 3,
    question: 'Feeling like an imposter in tech spaces',
    author: 'Anonymous',
    responses: 12,
    helpful: 67,
    topAnswer: '"Everyone feels this. The fact you\'re worried means you care. Keep learning, keep showing up." - Lindiwe N.',
  },
];

export const WELLNESS_RESOURCES = [
  { title: 'GBV Hotline', number: '0800 428 428', available: '24/7' },
  { title: 'SADAG Mental Health', number: '0800 567 567', available: '24/7' },
  { title: 'Childline SA', number: '0800 055 555', available: '24/7' },
];

export const SKILLS_GAP = [
  { skill: 'Welding', demand: 95, supply: 30 },
  { skill: 'Software Development', demand: 88, supply: 45 },
  { skill: 'Agri-Processing', demand: 82, supply: 25 },
  { skill: 'Digital Marketing', demand: 75, supply: 60 },
  { skill: 'Electrical', demand: 70, supply: 40 },
];

export const ADMIN_CAMPAIGNS = [
  { id: 1, title: 'Youth Internship Drive 2026', status: 'Published', reach: '8,400', responses: 312 },
  { id: 2, title: 'Women in Tech Grants', status: 'Draft', reach: '—', responses: 0 },
  { id: 3, title: 'ELIDZ Welding Apprenticeship', status: 'Published', reach: '3,200', responses: 89 },
];

export const SUBMISSIONS = [
  { id: 'A-102', name: 'Urban Greens Proposal', author: 'Sibongile Ndlovu', status: 'Shortlisted', score: 88 },
  { id: 'B-211', name: 'SkillSwap Pilot Plan', author: 'Lwazi Mahlangu', status: 'Under Review', score: 82 },
  { id: 'C-045', name: 'Township Tech Hub', author: 'Nomsa Dlamini', status: 'Submitted', score: 75 },
];

export const LEAN_CANVAS_TEMPLATE = {
  problem: '',
  solution: '',
  keyMetrics: '',
  uniqueValue: '',
  channels: '',
  segments: '',
  costStructure: '',
  revenueStreams: '',
};

export const AI_COFOUNDER_RESPONSE = `## Urban Farming Venture — Lean Canvas

**Problem:** Food insecurity and limited fresh produce access in Eastern Cape townships.

**Solution:** Modular vertical hydroponic farms in repurposed shipping containers, producing fresh vegetables year-round.

**Key Metrics:**
- 500kg produce/month per container
- 50 households served
- 30% cost reduction vs traditional farming

**Unique Value:** Hyper-local, pesticide-free produce delivered within 24 hours of harvest.

**Customer Segments:** Township households, local restaurants, school feeding programs.

**Channels:** Direct sales, WhatsApp ordering, community collection points.

**Cost Structure:**
- Container setup: R120,000
- Monthly operations: R8,000
- Seeds & nutrients: R3,000/month

**Revenue Streams:**
- Vegetable sales: R25,000/month
- Farm tours & training: R5,000/month

**Funding Ask:** R250,000 for 2 container farms + 6-month runway.

**Matched Opportunities:**
1. ELIDZ Agripark Grant (95% match) — R500K
2. NYDA Youth Grant (88% match) — R100K
3. IDC Green Fund (82% match) — R2M`;
