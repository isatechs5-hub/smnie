import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  Clock,
  GraduationCap,
  Search,
} from 'lucide-react';
import { AcademicImage } from '../components/AcademicImage';
import { CampusGalleryStrip } from '../components/CampusGalleryStrip';
import { EnquiryForm } from '../components/EnquiryForm';
import { SeoHead } from '../components/SeoHead';
import { INDIAN_CAMPUS_MEDIA } from '../lib/media';
import {
  BBA_PROGRAM_HIGHLIGHTS,
  CAREER_SUPPORT_PILLARS,
  LEADERSHIP_DIMENSIONS,
  LEARNING_FORMAT_METRICS,
  MANAGEMENT_CURRICULUM_MODULES,
  MANAGEMENT_PROGRAM_META,
  type LeadershipDimension,
  filterManagementModules,
} from '../data/managementProgram';

const HIGHLIGHT_ICONS = [Clock, GraduationCap, Briefcase] as const;

export const ManagementPage: React.FC = () => {
  const [selectedDimension, setSelectedDimension] = useState<LeadershipDimension>('all');
  const [moduleQuery, setModuleQuery] = useState('');
  const [expandedModules, setExpandedModules] = useState<number[]>([1]);

  const filteredModules = useMemo(
    () =>
      filterManagementModules(MANAGEMENT_CURRICULUM_MODULES, {
        dimension: selectedDimension,
        query: moduleQuery,
      }),
    [selectedDimension, moduleQuery]
  );

  const allFilteredExpanded =
    filteredModules.length > 0 &&
    filteredModules.every((mod) => expandedModules.includes(mod.number));

  const toggleModule = (num: number) => {
    setExpandedModules((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  const toggleExpandAll = () => {
    if (allFilteredExpanded) {
      setExpandedModules([]);
    } else {
      setExpandedModules(filteredModules.map((mod) => mod.number));
    }
  };

  const leadCareerPillars = CAREER_SUPPORT_PILLARS.slice(0, 2);
  const secondaryCareerPillars = CAREER_SUPPORT_PILLARS.slice(2);

  return (
    <>
      <SeoHead
        title="Management — National Institute of Engineering & Management"
        description="Explore the 3-Year Online Bachelor of Business Administration (Digital Marketing) and 15-Module Executive Leadership Curriculum at SMNIE — National Institute of Engineering & Management."
      />

      {/* 1. Institutional Hero & Programme Overview */}
      <section className="bg-[#061529] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-slate-300 mb-6 flex items-center gap-2"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#CFA756]">Management</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wider text-[#CFA756] uppercase mb-3">
                {MANAGEMENT_PROGRAM_META.instituteTitle}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.14] tracking-tight text-white">
                {MANAGEMENT_PROGRAM_META.programmeName}
              </h1>
              <p className="mt-2 font-serif text-xl sm:text-2xl text-[#CFA756] font-medium">
                {MANAGEMENT_PROGRAM_META.specialization}
              </p>
              <p className="mt-5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                {MANAGEMENT_PROGRAM_META.heroOverview}
              </p>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-xl">
                {MANAGEMENT_PROGRAM_META.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={`/admissions?course=${encodeURIComponent(
                    'Bachelor of Business Administration — Digital Marketing'
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#061529] bg-[#CFA756] hover:bg-[#dfb96c] rounded transition-colors whitespace-nowrap"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#management-curriculum"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/30 hover:border-white hover:bg-white/10 rounded transition-colors whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Explore 15-Module Curriculum</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[260px] lg:min-h-[360px] rounded overflow-hidden border border-white/15 bg-[#0B2241]">
                <AcademicImage
                  src={INDIAN_CAMPUS_MEDIA.seminarTraining}
                  alt="Indian faculty trainer presenting management concepts on a projector screen to Indian students in a compact college seminar room"
                  className="w-full h-full object-cover"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061529]/90 via-[#061529]/55 to-transparent px-5 py-4 flex items-center justify-between gap-4 text-xs text-slate-200">
                  <span>School of Management · SMNIE Academic Division</span>
                  <span className="font-mono text-[#CFA756] whitespace-nowrap">
                    3-Year Online BBA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Programme Structure Strip */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8">
            {BBA_PROGRAM_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <div key={item.id} className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-xs text-[#CFA756] font-medium">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.eyebrow}</span>
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-white">{item.title}</h2>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CampusGalleryStrip
        compact
        kicker="Indian-Standard Campus, Classroom & Training"
        heading="College Campus, Student Classrooms, Study Rooms & Training Facilities"
        itemIds={['college-campus', 'student-classroom', 'study-room', 'seminar-training']}
      />

      {/* 2. Career Readiness & Applied Industry Immersion (5 Bespoke Visual Pillars) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#8F6A24] uppercase mb-2">
              Career Readiness &amp; Industry Exposure
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B2241] leading-tight">
              Comprehensive Career Support Built Into Your Degree*
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Every semester combines conceptual business discipline with structured industry
              exposure, measurable readiness benchmarks, and direct employer engagement.
            </p>
          </div>

          {/* Lead Row: 2 Primary Visual Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {leadCareerPillars.map((pillar) => (
              <article
                key={pillar.id}
                className="border border-slate-200 rounded-md overflow-hidden bg-white flex flex-col"
              >
                <div className="aspect-video overflow-hidden bg-slate-100 border-b border-slate-200">
                  <AcademicImage
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#8F6A24] mb-1.5">
                      {pillar.index}. Career Pillar
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#0B2241]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="mt-5 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    {pillar.imageCaption}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Secondary Row: 3 Placement & Recruitment Pathways */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {secondaryCareerPillars.map((pillar) => (
              <article
                key={pillar.id}
                className="border border-slate-200 rounded-md overflow-hidden bg-white flex flex-col"
              >
                <div className="aspect-video overflow-hidden bg-slate-100 border-b border-slate-200">
                  <AcademicImage
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#8F6A24] mb-1.5">
                      {pillar.index}. Placement Pathway
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#0B2241]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    {pillar.imageCaption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Executive Learning Architecture & Academic Residency Metrics */}
      <section className="py-16 lg:py-20 bg-[#F7F4EE] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#8F6A24] uppercase mb-2">
              Pedagogy &amp; Delivery Structure
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B2241] leading-tight">
              Structured Learning Rhythm Across Campus, Live Sessions &amp; Peer Circles
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              Balancing weekly online convenience with immersive academic residencies, executive
              strategy briefings, and a practical leadership capstone track.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEARNING_FORMAT_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="bg-white border border-slate-200/90 rounded-md p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline gap-2.5 pb-4 mb-4 border-b border-slate-100">
                    <span className="font-serif text-4xl font-semibold text-[#0B2241] tabular-nums">
                      {metric.figure}
                    </span>
                    <span className="font-mono text-xs text-[#8F6A24] font-medium uppercase tracking-wide">
                      {metric.unit}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#0B2241]">
                    {metric.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {metric.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive 15-Module Senior Leadership & Management Curriculum */}
      <section id="management-curriculum" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wider text-[#8F6A24] uppercase mb-2">
                Academic Syllabus · 15 Core Modules
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B2241] leading-tight">
                Management &amp; Senior Leadership Curriculum
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Structured around five core dimensions of institutional leadership — corporate
                strategy, digital technology, financial acumen, ethical governance, and executive
                stewardship — preparing graduates to guide resilient, high-performing organisations.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                Showing {filteredModules.length} of {MANAGEMENT_CURRICULUM_MODULES.length} modules
              </span>
              <button
                type="button"
                onClick={toggleExpandAll}
                className="px-3.5 py-2 text-xs font-semibold text-[#0B2241] border border-slate-300 hover:border-[#0B2241] rounded transition-colors whitespace-nowrap"
              >
                {allFilteredExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            </div>
          </div>

          {/* Interactive Dimension Filter & Module Search Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
            <div
              role="group"
              aria-label="Filter curriculum by leadership dimension"
              className="flex flex-wrap items-center gap-1.5"
            >
              {LEADERSHIP_DIMENSIONS.map((dim) => {
                const active = selectedDimension === dim.key;
                return (
                  <button
                    key={dim.key}
                    type="button"
                    onClick={() => setSelectedDimension(dim.key)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#0B2241] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-[#0B2241]'
                    }`}
                  >
                    {dim.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="mgmt-module-search" className="sr-only">
                Search curriculum modules
              </label>
              <input
                id="mgmt-module-search"
                type="search"
                value={moduleQuery}
                onChange={(e) => setModuleQuery(e.target.value)}
                placeholder="Search modules (e.g. AI, Marketing, Finance)..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-slate-300 rounded focus:border-[#0B2241] focus:outline-none"
              />
            </div>
          </div>

          {/* Module Accordion List */}
          {filteredModules.length === 0 ? (
            <div className="py-12 text-center border border-slate-200 rounded-md bg-slate-50">
              <p className="text-sm text-slate-600">
                No curriculum modules matched &ldquo;{moduleQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDimension('all');
                  setModuleQuery('');
                }}
                className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-[#0B2241] rounded hover:bg-[#13315B]"
              >
                Reset Curriculum Filter
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden bg-white">
              {filteredModules.map((mod) => {
                const isOpen = expandedModules.includes(mod.number);
                const panelId = `curriculum-module-panel-${mod.number}`;
                return (
                  <div key={mod.code} data-testid={`management-module-${mod.number}`}>
                    <button
                      type="button"
                      onClick={() => toggleModule(mod.number)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 mb-1">
                          <span className="font-mono font-semibold text-[#8F6A24] tabular-nums">
                            Module {String(mod.number).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{mod.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.dimensionLabel}</span>
                        </div>
                        <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0B2241]">
                          {mod.title}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0B2241]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-5 sm:px-6 pb-6 pt-1 bg-[#FAFAF8] border-t border-slate-100 space-y-4"
                      >
                        <p className="text-sm text-slate-700 leading-relaxed max-w-3xl pt-2">
                          {mod.summary}
                        </p>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                            Key Learning Outcomes
                          </p>
                          <ul className="space-y-2 text-sm text-slate-700 max-w-3xl">
                            {mod.outcomes.map((outcome, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                                <span
                                  aria-hidden="true"
                                  className="font-mono text-xs text-[#8F6A24] mt-0.5 shrink-0"
                                >
                                  —
                                </span>
                                <span>{outcome}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <p className="mt-6 text-xs text-slate-500 leading-relaxed max-w-4xl">
            {MANAGEMENT_PROGRAM_META.disclaimer}
          </p>
        </div>
      </section>

      {/* 5. Admissions Counselling & Direct Programme Enquiry */}
      <section className="py-16 lg:py-20 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#8F6A24] uppercase">
                Admissions &amp; Academic Advisory
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0B2241] leading-tight">
                Request the Management Programme Prospectus
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Speak with the academic admissions team at the National Institute of Engineering
                &amp; Management (SMNIE) for upcoming cohort calendars, semester fee schedules,
                eligibility criteria, and campus residency dates.
              </p>
              <div className="pt-2 space-y-3 border-t border-slate-200 text-sm text-slate-700">
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-500">Programme Duration</span>
                  <span className="font-medium text-[#0B2241]">3 Years (6 Semesters)</span>
                </div>
                <div className="flex items-center justify-between py-1 border-t border-slate-200/70">
                  <span className="text-slate-500">Delivery Mode</span>
                  <span className="font-medium text-[#0B2241]">
                    Live Online Evening + Campus Residency
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-t border-slate-200/70">
                  <span className="text-slate-500">Specialization</span>
                  <span className="font-medium text-[#0B2241]">
                    Digital Marketing &amp; Executive Leadership
                  </span>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to={`/admissions?course=${encodeURIComponent(
                    'Bachelor of Business Administration — Digital Marketing'
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2241] hover:bg-[#13315B] rounded transition-colors"
                >
                  <span>Proceed to Online Application</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/pg-specialization"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B2241] border border-slate-300 hover:border-[#0B2241] rounded transition-colors"
                >
                  <span>Explore PG Specialization (MBA / CPM)</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-md p-6 sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-[#0B2241] mb-1">
                Submit a Management Programme Enquiry
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Our counsellors respond with cohort timelines, syllabus details, and verification
                guidance.
              </p>
              <EnquiryForm
                defaultType="course"
                defaultCourseName="Bachelor of Business Administration — Digital Marketing"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
