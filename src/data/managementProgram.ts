export type LeadershipDimension =
  | 'all'
  | 'strategy'
  | 'technology'
  | 'finance'
  | 'governance'
  | 'leadership';

export interface CareerPillarItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface ProgramHighlightItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface LearningFormatMetric {
  id: string;
  figure: string;
  unit: string;
  title: string;
  description: string;
}

export interface CurriculumModule {
  number: number;
  code: string;
  title: string;
  dimension: Exclude<LeadershipDimension, 'all'>;
  dimensionLabel: string;
  summary: string;
  outcomes: string[];
}

export const MANAGEMENT_MEDIA = {
  heroHall: '/assets/management/mgmt_hero_hall_1796629791414.jpg',
  handsOnTraining: '/assets/management/mgmt_hands_on_training_1796629792523.jpg',
  industryLeaders: '/assets/management/mgmt_industry_leaders_1796629793377.jpg',
  placementReadiness: '/assets/management/mgmt_placement_readiness_1796629793804.jpg',
  interviewPrep: '/assets/management/mgmt_interview_prep_1796629794153.jpg',
  careerFair: '/assets/management/mgmt_career_fair_1796629795602.jpg',
} as const;

export const MANAGEMENT_PROGRAM_META = {
  instituteTitle: 'National Institute of Engineering & Management',
  programmeName: 'Bachelor of Business Administration',
  specialization: 'Specialization in Digital Marketing',
  tagline: 'Structured career readiness and executive management foundations built for modern organisations.*',
  heroOverview:
    'Offered through the School of Management at the National Institute of Engineering & Management (SMNIE), this 3-year online undergraduate degree unites contemporary digital marketing practice with strategic leadership, financial reasoning, and guided employability support.',
  disclaimer:
    '*Career support, mock assessments, hiring showcases, and employer interview pathways are provided subject to attendance benchmarks, academic standing, and participating employer schedules.',
} as const;

export const CAREER_SUPPORT_PILLARS: CareerPillarItem[] = [
  {
    id: 'applied-training',
    index: '01',
    title: 'Get Job Ready Through Applied Training',
    description:
      'Build demonstrable workplace proficiency through live digital campaign simulations, marketing analytics labs, and guided business casework.',
    image: MANAGEMENT_MEDIA.handsOnTraining,
    imageAlt: 'Management students collaborating on digital marketing analytics projects in a studio',
    imageCaption: 'Applied digital marketing and business analytics labs',
  },
  {
    id: 'industry-practitioners',
    index: '02',
    title: 'Learn Directly from Industry Practitioners',
    description:
      'Participate in interactive dialogues with seasoned managers and functional specialists to understand current hiring standards and real commercial challenges.',
    image: MANAGEMENT_MEDIA.industryLeaders,
    imageAlt: 'Senior business executive leading a roundtable seminar with management learners',
    imageCaption: 'Executive practitioner roundtables and market briefings',
  },
  {
    id: 'placement-readiness',
    index: '03',
    title: 'Build Confidence for Competitive Placements',
    description:
      'Measure analytical, quantitative, and communication growth through structured periodic readiness assessments and portfolio feedback.',
    image: MANAGEMENT_MEDIA.placementReadiness,
    imageAlt: 'Career advisor reviewing a student portfolio and resume at an academic desk',
    imageCaption: 'Continuous readiness evaluations and portfolio coaching',
  },
  {
    id: 'curated-interviews',
    index: '04',
    title: 'Up to 3 Curated Employer Interview Pathways',
    description:
      'Eligible final-year learners receive structured role briefings, up to three scheduled employer interviews, and constructive post-interview coaching.*',
    image: MANAGEMENT_MEDIA.interviewPrep,
    imageAlt: 'Graduate candidate in a formal recruitment interview across a sunlit boardroom table',
    imageCaption: 'Role briefings, structured interviews, and debrief sessions',
  },
  {
    id: 'hiring-showcase',
    index: '05',
    title: 'Institutional Career & Hiring Showcases',
    description:
      'Attend SMNIE-hosted recruitment drives and virtual hiring fairs to engage directly with participating corporate and growth-stage employers.',
    image: MANAGEMENT_MEDIA.careerFair,
    imageAlt: 'Students networking with corporate recruiters inside a university career fair atrium',
    imageCaption: 'Direct employer engagement and institutional hiring fairs',
  },
];

export const BBA_PROGRAM_HIGHLIGHTS: ProgramHighlightItem[] = [
  {
    id: 'online-evening-format',
    eyebrow: '3-Year Online Programme',
    title: 'Live Interactive Evening Classes',
    description:
      'Attend structured live online evening sessions designed to accommodate both full-time undergraduate learners and early-career working professionals.',
  },
  {
    id: 'smnie-bba-degree',
    eyebrow: 'School of Management · SMNIE',
    title: 'Online BBA Degree in Digital Marketing',
    description:
      'Complete a six-semester Bachelor of Business Administration curriculum through the National Institute of Engineering & Management with focused digital marketing coursework.',
  },
  {
    id: 'career-advancement',
    eyebrow: 'Dedicated Placement Cell',
    title: 'Comprehensive Career Guidance',
    description:
      'Benefit from structured resume clinics, small-group career planning workshops, practice interviews, and professional communication seminars.',
  },
];

export const LEARNING_FORMAT_METRICS: LearningFormatMetric[] = [
  {
    id: 'campus-residency',
    figure: '9',
    unit: 'Days',
    title: 'On-Campus Academic Residency',
    description:
      'Intensive in-person leadership workshops, case colloquiums, and faculty seminars hosted across SMNIE academic centres.',
  },
  {
    id: 'weekly-live',
    figure: '1',
    unit: 'Session / Week',
    title: 'Weekly Live Online Colloquium',
    description:
      'Scheduled real-time virtual classes encouraging active discussion, live Q&A, and practitioner insights.',
  },
  {
    id: 'capstone-challenge',
    figure: '01',
    unit: 'Capstone Track',
    title: 'Strategic Growth Initiative',
    description:
      'Applied capstone challenge in which learners translate core management frameworks into an actionable enterprise growth plan.',
  },
  {
    id: 'executive-briefings',
    figure: '12',
    unit: 'Sessions',
    title: 'Executive Strategy Briefings',
    description:
      'Focused practitioner masterclasses examining boardroom trade-offs, commercial scaling, and operational execution.',
  },
  {
    id: 'peer-circles',
    figure: '10',
    unit: 'Sessions',
    title: 'Structured Peer Roundtables',
    description:
      'Moderated small-group cohort circles built for structured reflection, cross-functional perspective sharing, and applied critique.',
  },
  {
    id: 'faculty-lectures',
    figure: '28',
    unit: 'Sessions',
    title: 'Faculty-Led Core Lectures',
    description:
      'Live academic sessions led by senior SMNIE management faculty spanning corporate strategy, finance, emerging technology, and leadership.',
  },
];

export const LEADERSHIP_DIMENSIONS: Array<{ key: LeadershipDimension; label: string }> = [
  { key: 'all', label: 'All Dimensions' },
  { key: 'strategy', label: 'Strategy & Markets' },
  { key: 'technology', label: 'Technology & Digital' },
  { key: 'finance', label: 'Finance & Operations' },
  { key: 'governance', label: 'Governance & Ethics' },
  { key: 'leadership', label: 'Executive Leadership' },
];

export const MANAGEMENT_CURRICULUM_MODULES: CurriculumModule[] = [
  {
    number: 1,
    code: 'MGT-01',
    title: 'Strategic Thinking in Complex Markets',
    dimension: 'strategy',
    dimensionLabel: 'Strategy & Markets',
    summary:
      'Establish disciplined frameworks for framing competitive arenas, evaluating trade-offs, and articulating coherent enterprise direction.',
    outcomes: [
      'Frame high-stakes strategic options and determine where an organisation can compete sustainably.',
      'Evaluate how durable competitive advantages are constructed and defended as markets evolve.',
      'Weigh ethical obligations and institutional governance standards within strategic choices.',
      'Communicate strategic priorities with clarity and rigor to executive boards and stakeholders.',
    ],
  },
  {
    number: 2,
    code: 'MGT-02',
    title: 'Applied Artificial Intelligence for Business Decisions',
    dimension: 'technology',
    dimensionLabel: 'Technology & Digital',
    summary:
      'Translate data analytics and intelligent automation into measurable commercial outcomes across customer and operational workflows.',
    outcomes: [
      'Identify high-impact enterprise use cases for predictive analytics and automation.',
      'Assess data quality, deployment readiness, and return on technology investment.',
      'Manage human-AI collaboration responsibly across business functions.',
    ],
  },
  {
    number: 3,
    code: 'MGT-03',
    title: 'Sustainable Strategy and Responsible Enterprise',
    dimension: 'governance',
    dimensionLabel: 'Governance & Ethics',
    summary:
      'Align long-term commercial resilience with environmental stewardship, social accountability, and transparent institutional reporting.',
    outcomes: [
      'Integrate sustainability metrics into core capital allocation and supply-chain planning.',
      'Balance short-term operating targets against multi-year stakeholder value creation.',
      'Design accountable governance structures for responsible institutional growth.',
    ],
  },
  {
    number: 4,
    code: 'MGT-04',
    title: 'Digital Marketing Strategy and Brand Growth',
    dimension: 'technology',
    dimensionLabel: 'Technology & Digital',
    summary:
      'Master omnichannel customer acquisition, brand positioning, performance measurement, and digital demand architecture.',
    outcomes: [
      'Construct integrated search, social, content, and retention marketing funnels.',
      'Evaluate unit economics, customer acquisition cost, and lifetime value across digital channels.',
      'Translate audience analytics into differentiated brand positioning and campaign execution.',
    ],
  },
  {
    number: 5,
    code: 'MGT-05',
    title: 'Financial Acumen: From Statements to Strategic Narrative',
    dimension: 'finance',
    dimensionLabel: 'Finance & Operations',
    summary:
      'Interpret financial statements, capital structure, and cash-flow drivers to guide disciplined business decisions.',
    outcomes: [
      'Analyse profitability, working capital efficiency, and balance-sheet resilience.',
      'Evaluate investment proposals using structured valuation and risk-return criteria.',
      'Link operational KPIs directly to enterprise financial performance narratives.',
    ],
  },
  {
    number: 6,
    code: 'MGT-06',
    title: 'Purpose-Driven Organizational Leadership',
    dimension: 'leadership',
    dimensionLabel: 'Executive Leadership',
    summary:
      'Develop authentic leadership habits that align institutional purpose, team accountability, and sustained motivation.',
    outcomes: [
      'Articulate clear organisational purpose that informs daily managerial priorities.',
      'Build high-trust teams capable of executing ambitious cross-functional mandates.',
      'Reflect critically on personal leadership style, resilience, and decision bias.',
    ],
  },
  {
    number: 7,
    code: 'MGT-07',
    title: 'Decision-Making Under Volatility and Market Shift',
    dimension: 'strategy',
    dimensionLabel: 'Strategy & Markets',
    summary:
      'Equip managers to lead calmly through macroeconomic shifts, competitive disruption, and ambiguous information.',
    outcomes: [
      'Use scenario planning to stress-test core business assumptions before shocks arrive.',
      'Establish rapid feedback loops for structured decisions when data is incomplete.',
      'Protect core capabilities while piloting disciplined strategic pivots.',
    ],
  },
  {
    number: 8,
    code: 'MGT-08',
    title: 'Adaptive Organisations and Transformation Architecture',
    dimension: 'leadership',
    dimensionLabel: 'Executive Leadership',
    summary:
      'Lead enterprise-wide change programmes by aligning structure, culture, incentives, and talent capabilities.',
    outcomes: [
      'Diagnose structural bottlenecks that slow cross-departmental responsiveness.',
      'Sequence organisational change milestones to sustain momentum and morale.',
      'Embed continuous learning rhythms into operating teams.',
    ],
  },
  {
    number: 9,
    code: 'MGT-09',
    title: 'Operational Agility and Value-Chain Excellence',
    dimension: 'finance',
    dimensionLabel: 'Finance & Operations',
    summary:
      'Turn supply chains, service delivery, and quality systems into dependable sources of competitive differentiation.',
    outcomes: [
      'Map end-to-end process throughput, cost drivers, and service-level reliability.',
      'Apply lean and quality-control methods to reduce operational friction.',
      'Design resilient supplier and fulfillment networks for scalable growth.',
    ],
  },
  {
    number: 10,
    code: 'MGT-10',
    title: 'Growth Through Strategic Alliances and Acquisitions',
    dimension: 'strategy',
    dimensionLabel: 'Strategy & Markets',
    summary:
      'Examine when to build, partner, or acquire—and how to capture real value during post-deal integration.',
    outcomes: [
      'Assess strategic fit, synergy assumptions, and commercial risks in partnerships and M&A.',
      'Structure joint ventures and alliance governance to protect mutual incentives.',
      'Plan disciplined cultural and operational integration milestones.',
    ],
  },
  {
    number: 11,
    code: 'MGT-11',
    title: 'Global Strategy and Cross-Border Market Expansion',
    dimension: 'strategy',
    dimensionLabel: 'Strategy & Markets',
    summary:
      'Navigate international market entry, regional adaptation, regulatory landscapes, and global competition.',
    outcomes: [
      'Evaluate attractiveness, entry modes, and institutional barriers in new geographies.',
      'Balance global scale efficiencies with local customer and regulatory adaptation.',
      'Coordinate distributed teams across diverse cultural and commercial markets.',
    ],
  },
  {
    number: 12,
    code: 'MGT-12',
    title: 'Ethical Conduct and Institutional Integrity',
    dimension: 'governance',
    dimensionLabel: 'Governance & Ethics',
    summary:
      'Strengthen moral judgment, regulatory compliance, and transparent accountability under commercial pressure.',
    outcomes: [
      'Recognise conflicts of interest, reputational hazards, and governance blind spots early.',
      'Establish practical compliance controls and safe escalation channels.',
      'Model principled decision-making across internal teams and external partnerships.',
    ],
  },
  {
    number: 13,
    code: 'MGT-13',
    title: 'Platform Business Models and Ecosystem Partnerships',
    dimension: 'technology',
    dimensionLabel: 'Technology & Digital',
    summary:
      'Understand network effects, multi-sided digital platforms, and partner-led value creation in modern economies.',
    outcomes: [
      'Analyse how network effects and switching costs reshape industry value chains.',
      'Design partner ecosystems and API-enabled service extensions.',
      'Manage platform trust, pricing structures, and ecosystem governance.',
    ],
  },
  {
    number: 14,
    code: 'MGT-14',
    title: 'Executive Presence, Persuasion, and Stakeholder Alignment',
    dimension: 'leadership',
    dimensionLabel: 'Executive Leadership',
    summary:
      'Hone senior-level communication, negotiation strategy, and coalition building across complex organisations.',
    outcomes: [
      'Craft concise, evidence-backed executive recommendations for senior decision-makers.',
      'Navigate high-stakes negotiations using principled interest-based methods.',
      'Build durable alignment across competing functional priorities.',
    ],
  },
  {
    number: 15,
    code: 'MGT-15',
    title: 'Boardroom Stewardship and Institutional Oversight',
    dimension: 'governance',
    dimensionLabel: 'Governance & Ethics',
    summary:
      'Prepare leaders to engage constructively with boards, oversee enterprise risk, and safeguard long-term institutional mission.',
    outcomes: [
      'Understand board committees, fiduciary duties, and executive-board accountability.',
      'Present balanced risk registers, capital plans, and performance reviews effectively.',
      'Steward organisational continuity, succession readiness, and institutional reputation.',
    ],
  },
];

export function filterManagementModules(
  modules: CurriculumModule[],
  opts: { dimension?: LeadershipDimension; query?: string }
): CurriculumModule[] {
  const dim = opts.dimension ?? 'all';
  const q = (opts.query ?? '').trim().toLowerCase();

  return modules.filter((mod) => {
    if (dim !== 'all' && mod.dimension !== dim) {
      return false;
    }
    if (q) {
      const haystack = `${mod.code} module ${mod.number} ${mod.title} ${mod.dimensionLabel} ${mod.summary} ${mod.outcomes.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    }
    return true;
  });
}
