export type PathwayCategory = 'all' | 'pg' | 'ug' | 'career';

export interface FacilityHighlight {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface BbaStreamItem {
  number: string;
  title: string;
  focus: string;
}

export interface SalaryBenchmark {
  id: string;
  trackTitle: string;
  subtitle: string;
  earlyLpa: string;
  midLpa: string;
  seniorLpa: string;
  earlyNumeric: number;
  midNumeric: number;
  seniorNumeric: number;
  notes: string;
}

export interface ManagementPathwayDetail {
  id: string;
  category: Exclude<PathwayCategory, 'all'>;
  levelLabel: string;
  duration: string;
  title: string;
  overview: string;
  skills: string[];
  roles: string[];
  eligibility: string;
  sectors: string;
  illustrativeEmployers?: string;
}

export const PG_MEDIA = {
  cpmHero: '/assets/campus/indian_technical_training_1796632525141.jpg',
  studentClassroom: '/assets/campus/indian_classroom_lecture_1796632523057.jpg',
  trainingHall: '/assets/campus/indian_seminar_training_1796632526206.jpg',
  appliedTraining: '/assets/campus/indian_study_room_1796632524275.jpg',
} as const;

export const CPM_FLAGSHIP = {
  kicker: 'PG Specialization · SMNIE School of Engineering & Management',
  title: 'MBA in Construction Project Management (CPM)',
  duration: '2 Years (4 Semesters)',
  headline: 'Shape modern infrastructure with an MBA in Construction Project Management',
  summary:
    'A disciplined integration of academic depth, AI-assisted project planning workflows, and live infrastructure casework built to prepare industry-ready project leaders. Benefit from personalized learning support, round-the-clock academic mentorship, and practical digital simulations tailored for modern engineering and enterprise environments.',
  pillars: [
    {
      index: '01',
      title: 'Infrastructure & Project Controls',
      description:
        'Master construction scheduling, contract administration, cost estimation, risk governance, and capital project execution.',
    },
    {
      index: '02',
      title: 'AI-Assisted Planning & Digital Simulations',
      description:
        'Apply digital project twins, resource forecasting models, and interactive business simulations to real capital timelines.',
    },
    {
      index: '03',
      title: '24x7 Mentorship & Personalized Guidance',
      description:
        'Receive continuous academic guidance, structured capstone reviews, and personalized study support across all four semesters.',
    },
  ],
} as const;

export const CAMPUS_TRAINING_FACILITIES: FacilityHighlight[] = [
  {
    id: 'student-classroom',
    label: '01 · Classroom Level',
    title: 'Indian-Standard Student Classrooms',
    description:
      'Modest, well-ventilated Indian college classrooms equipped for chalkboard problem-solving, structured faculty lectures, and collaborative cohort discussions.',
    image: PG_MEDIA.studentClassroom,
    imageAlt: 'Indian college professor teaching an engineering diagram on a chalkboard to Indian students seated at classroom benches',
    caption: 'Structured classroom instruction for engineering and management cohorts',
  },
  {
    id: 'training-hall',
    label: '02 · Training Level',
    title: 'Seminar & Management Training Room',
    description:
      'Compact projector-equipped college training room hosting management workshops, case presentations, placement briefings, and interactive faculty seminars.',
    image: PG_MEDIA.trainingHall,
    imageAlt: 'Indian faculty trainer presenting management concepts on a projector screen to Indian students in a compact college seminar room',
    caption: 'Workshops, management briefings, and practical training seminars',
  },
  {
    id: 'applied-training-studio',
    label: '03 · Studying Level',
    title: 'Academic Library & Group Study Room',
    description:
      'Dedicated Indian college study room where postgraduate and undergraduate learners work through textbooks, project calculations, and exam preparation together.',
    image: PG_MEDIA.appliedTraining,
    imageAlt: 'Indian college students studying together with textbooks, notebooks, calculators, and laptops in a modest college library room',
    caption: 'Quiet textbook study tables, project reviews, and peer preparation',
  },
];

export const BBA_AFTER_12TH_STREAMS: BbaStreamItem[] = [
  { number: '01', title: 'BBA (General)', focus: 'Core business administration, organizational fundamentals, and managerial decision-making.' },
  { number: '02', title: 'BBA Marketing', focus: 'Consumer research, brand positioning, digital channels, and commercial strategy.' },
  { number: '03', title: 'BBA Human Resource Management', focus: 'Talent acquisition, workplace policy, organizational behaviour, and employee development.' },
  { number: '04', title: 'BBA Business Management', focus: 'Enterprise operations, cross-functional planning, and administrative leadership.' },
  { number: '05', title: 'BBA Banking and Finance', focus: 'Commercial banking, financial markets, credit appraisal, and wealth advisory.' },
  { number: '06', title: 'BBA Corporate Law', focus: 'Company regulation, commercial contracts, governance frameworks, and compliance.' },
  { number: '07', title: 'BBA Design Management', focus: 'Product innovation, design thinking, and creative strategy within commercial firms.' },
  { number: '08', title: 'BBA Business Economics', focus: 'Microeconomic pricing, macroeconomic policy, forecasting, and market analysis.' },
  { number: '09', title: 'BBA Accounting and Finance', focus: 'Financial reporting, managerial costing, auditing principles, and taxation.' },
  { number: '10', title: 'BBA International Business', focus: 'Cross-border trade, global logistics, export policy, and multinational operations.' },
];

export const PG_AND_MANAGEMENT_PATHWAYS: ManagementPathwayDetail[] = [
  {
    id: 'mba-cpm',
    category: 'pg',
    levelLabel: 'Postgraduate · PG Specialization',
    duration: '2 Years',
    title: 'MBA in Construction Project Management (CPM)',
    overview:
      'Designed for engineering graduates and built-environment professionals seeking leadership roles across civil infrastructure, real estate development, EPC contracting, and urban transport projects.',
    eligibility: 'Bachelor’s degree in Engineering, Architecture, Commerce, or allied discipline from a recognised institution.',
    skills: ['Project Scheduling', 'Contract Governance', 'Cost Control', 'AI Planning Tools', 'Risk Mitigation'],
    roles: ['Construction Project Manager', 'Infrastructure Planner', 'EPC Contracts Lead', 'Capital Projects Consultant'],
    sectors: 'Infrastructure EPC, Smart Cities, Real Estate, Highways, Metro & Energy Projects',
  },
  {
    id: 'mba-supply-chain',
    category: 'pg',
    levelLabel: 'Postgraduate · MBA Specialization',
    duration: '2 Years',
    title: 'MBA in Supply Chain Management',
    overview:
      'Covers end-to-end procurement, inventory analytics, logistics network design, vendor management, and global distribution systems. Equips graduates to streamline operational costs and improve delivery reliability across manufacturing and e-commerce.',
    eligibility: 'Recognised undergraduate degree (any stream); admission based on academic review and institutional counselling.',
    skills: ['Demand Forecasting', 'Procurement Strategy', 'Logistics Optimization', 'ERP Operations', 'Inventory Analytics'],
    roles: ['Supply Chain Analyst', 'Operations Manager', 'Logistics Coordinator', 'Procurement Specialist'],
    sectors: 'Manufacturing, Retail & E-Commerce, Maritime & Freight, Pharmaceuticals, Automotive',
    illustrativeEmployers: 'Global logistics networks, FMCG corporations, manufacturing groups, and technology-led supply firms',
  },
  {
    id: 'mba-general',
    category: 'pg',
    levelLabel: 'Postgraduate · Regular or Distance',
    duration: '2 Years',
    title: 'Master of Business Administration (MBA)',
    overview:
      'A comprehensive two-year postgraduate degree available through regular guided study or flexible distance learning. Develops leadership judgment in corporate management, business ethics, strategic marketing, and institutional responsibility.',
    eligibility: 'Bachelor’s degree in any discipline from a recognised university.',
    skills: ['Strategic Management', 'Business Ethics', 'Corporate Governance', 'Market Analysis', 'Executive Leadership'],
    roles: ['Product Manager', 'Brand Manager', 'Business Manager', 'Investment Banking Associate'],
    sectors: 'Corporate Enterprise, Consumer Brands, Management Consulting, Financial Services',
  },
  {
    id: 'mba-finance',
    category: 'pg',
    levelLabel: 'Postgraduate · MBA Specialization',
    duration: '2 Years',
    title: 'MBA in Finance',
    overview:
      'A focused two-year postgraduate specialization examining corporate finance, capital budgeting, treasury operations, equity valuation, and institutional risk management.',
    eligibility: 'Recognised Bachelor’s degree with quantitative aptitude.',
    skills: ['Financial Modelling', 'Treasury Operations', 'Asset Valuation', 'Corporate Banking', 'Risk Analysis'],
    roles: ['Financial Analyst', 'Corporate Treasurer', 'Asset Manager', 'Corporate Banking Officer'],
    sectors: 'Commercial & Investment Banking, Asset Management, Corporate Treasury, FinTech',
  },
  {
    id: 'mba-hrm',
    category: 'pg',
    levelLabel: 'Postgraduate · MBA Specialization',
    duration: '2 Years',
    title: 'MBA in Human Resource Management (HRM)',
    overview:
      'Two-year postgraduate programme preparing specialists to scale organizational capability thoughtfully even under resource constraints—spanning recruitment, compensation design, industrial relations, and HR systems.',
    eligibility: 'Bachelor’s degree in any stream from a recognised university.',
    skills: ['Talent Acquisition', 'Workforce Planning', 'HR Analytics & HRIS', 'Organizational Design', 'Labour Compliance'],
    roles: ['HR Consultant', 'HR Manager', 'Talent Recruiter', 'HR IT Specialist'],
    sectors: 'IT Services, Manufacturing, Healthcare, Banking, Consulting & Corporate HR',
  },
  {
    id: 'bba-core',
    category: 'ug',
    levelLabel: 'Undergraduate · After 12th (Any Stream)',
    duration: '3 Years',
    title: 'Bachelor of Business Administration (BBA)',
    overview:
      'A three-year undergraduate management programme open to students from Mathematics, Science, Arts, or Commerce after Class 12. Introduces foundational management principles, organizational discipline, and analytical problem-solving.',
    eligibility: '10+2 (Higher Secondary) pass from any recognised board (Science, Commerce, Arts, or Mathematics).',
    skills: ['Problem Solving', 'Interpersonal Communication', 'Teamwork', 'Decision Making', 'Organizational Planning'],
    roles: ['Financial Analyst', 'Data Analyst', 'HR Coordinator', 'Management Consultancy Associate'],
    sectors: 'IT & Business Consulting, Banking, Corporate Operations, Analytics & Services',
    illustrativeEmployers: 'Major IT, consulting, and enterprise services organizations such as Genpact, HCL, IBM, TCS, and Accenture (illustrative industry hiring landscape)',
  },
  {
    id: 'bba-international',
    category: 'ug',
    levelLabel: 'Undergraduate · Global Business Track',
    duration: '3 Years',
    title: 'BBA in International Business',
    overview:
      'A three-year undergraduate degree focused on managing cross-border enterprises—covering global trade policy, international finance, cross-cultural teams, and multinational distribution of goods, services, and technologies.',
    eligibility: '10+2 (Higher Secondary) pass in any stream from a recognised board.',
    skills: ['Global Trade Policy', 'Export-Import Operations', 'Cross-Cultural Leadership', 'International Distribution'],
    roles: ['International HR Manager', 'Global Training Manager', 'Global Distribution Manager', 'Export Operations Executive'],
    sectors: 'Multinational Corporations, Export Houses, Global Logistics, International Trade Consultancies',
  },
  {
    id: 'relationship-manager',
    category: 'career',
    levelLabel: 'Banking & Financial Services Pathway',
    duration: 'Career Track',
    title: 'Relationship Manager (Banking & Client Advisory)',
    overview:
      'Relationship Managers represent commercial and retail banks—cultivating long-term client portfolios, mentoring junior associates, maintaining compliant documentation, and coordinating Direct Sales Associates (DSA) and Direct Sales Teams (DST).',
    eligibility: 'Strong fit for BBA/MBA Banking, Finance, or Business Management graduates with client-facing aptitude.',
    skills: ['Client Portfolio Curation', 'Team Training', 'Banking Documentation', 'DSA / DST Coordination', 'Networking & Leadership'],
    roles: ['Banking Relationship Manager', 'Wealth Advisor', 'DSA/DST Channel Lead', 'Branch Portfolio Officer'],
    sectors: 'Private & Public Sector Banks, NBFCs, Wealth Management, Retail Financial Services',
  },
  {
    id: 'hr-manager-track',
    category: 'career',
    levelLabel: 'People Leadership Pathway',
    duration: 'Career Track',
    title: 'HR Manager Career Track',
    overview:
      'Ideal for leaders who excel at guiding people with clarity, fairness, and strategic intent. HR Managers align hiring, employee engagement, performance frameworks, and workplace culture to help organizations thrive.',
    eligibility: 'Recommended pathway via BBA HRM followed by MBA in Human Resource Management.',
    skills: ['People Management', 'Clear Communication', 'Conflict Resolution', 'Performance Governance', 'Talent Development'],
    roles: ['HR Manager', 'People Operations Lead', 'Employee Relations Manager', 'HR Business Partner'],
    sectors: 'Corporate Enterprises, Technology Firms, Infrastructure Companies, Global Capability Centres',
  },
];

export const SALARY_BENCHMARKS: SalaryBenchmark[] = [
  {
    id: 'bba-ib-management',
    trackTitle: 'BBA / International Business & Management',
    subtitle: 'Undergraduate Management & Global Operations Progression',
    earlyLpa: '₹2.5 LPA',
    midLpa: '₹6.5 LPA',
    seniorLpa: '₹10.5 LPA',
    earlyNumeric: 2.5,
    midNumeric: 6.5,
    seniorNumeric: 10.5,
    notes: 'Typical trajectory across business analysis, international operations, and corporate consultancy roles.',
  },
  {
    id: 'mba-supply-chain-salary',
    trackTitle: 'MBA in Supply Chain Management',
    subtitle: 'Operations, Logistics & Procurement Career Progression',
    earlyLpa: '₹1.0 LPA',
    midLpa: '₹2.5 LPA',
    seniorLpa: '₹8.5 LPA',
    earlyNumeric: 1.0,
    midNumeric: 2.5,
    seniorNumeric: 8.5,
    notes: 'Reflects entry-level logistics coordination advancing to senior multi-region supply chain leadership.',
  },
  {
    id: 'hr-manager-salary',
    trackTitle: 'HR Manager (MBA HRM / People Operations)',
    subtitle: 'Human Resources & Talent Leadership Progression',
    earlyLpa: '₹2.0 LPA',
    midLpa: '₹4.0 LPA',
    seniorLpa: '₹11.0 LPA',
    earlyNumeric: 2.0,
    midNumeric: 4.0,
    seniorNumeric: 11.0,
    notes: 'Progression from HR executive and talent recruitment into senior HR business partnering and leadership.',
  },
];

export const PATHWAY_FILTERS: Array<{ key: PathwayCategory; label: string }> = [
  { key: 'all', label: 'All Pathways' },
  { key: 'pg', label: 'Postgraduate (MBA / CPM)' },
  { key: 'ug', label: 'Undergraduate (BBA After 12th)' },
  { key: 'career', label: 'Specialized Career Tracks' },
];

export function filterPgPathways(
  items: ManagementPathwayDetail[],
  opts: { category?: PathwayCategory; query?: string }
): ManagementPathwayDetail[] {
  const cat = opts.category ?? 'all';
  const q = (opts.query ?? '').trim().toLowerCase();

  return items.filter((item) => {
    if (cat !== 'all' && item.category !== cat) {
      return false;
    }
    if (q) {
      const hay = `${item.title} ${item.levelLabel} ${item.overview} ${item.skills.join(' ')} ${item.roles.join(' ')} ${item.sectors}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });
}
