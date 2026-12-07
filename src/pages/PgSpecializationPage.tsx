import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Clock,
  GraduationCap,
  IndianRupee,
  Search,
  Users,
} from 'lucide-react';
import { AcademicImage } from '../components/AcademicImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { SeoHead } from '../components/SeoHead';
import {
  BBA_AFTER_12TH_STREAMS,
  CAMPUS_TRAINING_FACILITIES,
  CPM_FLAGSHIP,
  PATHWAY_FILTERS,
  PG_AND_MANAGEMENT_PATHWAYS,
  PG_MEDIA,
  SALARY_BENCHMARKS,
  type PathwayCategory,
  filterPgPathways,
} from '../data/pgSpecialization';

export const PgSpecializationPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<PathwayCategory>('all');
  const [pathwayQuery, setPathwayQuery] = useState('');

  const filteredPathways = useMemo(
    () =>
      filterPgPathways(PG_AND_MANAGEMENT_PATHWAYS, {
        category: selectedCategory,
        query: pathwayQuery,
      }),
    [selectedCategory, pathwayQuery]
  );

  return (
    <>
      <SeoHead
        title="PG Specialization — MBA in Construction Project Management & Management Pathways"
        description="Explore PG Specializations at SMNIE including the 2-Year MBA in Construction Project Management (CPM), MBA in Supply Chain, Finance, HRM, BBA courses after 12th, campus classrooms, training halls, and career salary benchmarks."
      />

      {/* 1. Flagship Hero: PG Specialization — MBA in Construction Project Management (CPM) */}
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
            <Link to="/management" className="hover:text-white transition-colors">
              Management
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#CFA756]">PG Specialization</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wider text-[#CFA756] uppercase mb-3">
                {CPM_FLAGSHIP.kicker}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.14] tracking-tight text-white">
                {CPM_FLAGSHIP.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#CFA756] font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Duration: {CPM_FLAGSHIP.duration}</span>
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-white/30">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Infrastructure &amp; Capital Projects</span>
                </span>
              </div>
              <p className="mt-5 font-serif text-lg sm:text-xl text-slate-100 leading-snug">
                {CPM_FLAGSHIP.headline}
              </p>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                {CPM_FLAGSHIP.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={`/admissions?course=${encodeURIComponent(
                    'MBA in Construction Project Management (CPM)'
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#061529] bg-[#CFA756] hover:bg-[#dfb96c] rounded transition-colors whitespace-nowrap"
                >
                  <span>Apply for MBA (CPM)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#management-pathways"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-white/30 hover:border-white hover:bg-white/10 rounded transition-colors whitespace-nowrap"
                >
                  <span>Compare UG &amp; PG Pathways</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[260px] lg:min-h-[360px] rounded overflow-hidden border border-white/15 bg-[#0B2241]">
                <AcademicImage
                  src={PG_MEDIA.cpmHero}
                  alt="Indian technical instructor guiding engineering and project management students during practical workbench training"
                  className="w-full h-full object-cover"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061529]/90 via-[#061529]/55 to-transparent px-5 py-4 flex items-center justify-between gap-4 text-xs text-slate-200">
                  <span>Applied Technical &amp; Project Training Lab · SMNIE</span>
                  <span className="font-mono text-[#CFA756] whitespace-nowrap">2-Year PG Degree</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column CPM Key Highlights */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8">
            {CPM_FLAGSHIP.pillars.map((pillar) => (
              <div key={pillar.index} className="space-y-2">
                <p className="font-mono text-xs text-[#CFA756]">{pillar.index}.</p>
                <h2 className="font-serif text-xl font-semibold text-white">{pillar.title}</h2>
                <p className="text-sm text-slate-300 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Top Campus Learning Spaces: Student Classrooms, Training Hall & Applied Labs */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#8F6A24] uppercase mb-2">
              Academic Infrastructure &amp; Training Environments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B2241] leading-tight">
              Student Classrooms, Training Hall &amp; Applied Management Labs
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Designed for focused classroom study, large-format executive training sessions, and
              mentored quantitative casework across engineering and management programmes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CAMPUS_TRAINING_FACILITIES.map((facility) => (
              <article
                key={facility.id}
                data-testid={`facility-card-${facility.id}`}
                className="border border-slate-200 rounded-md overflow-hidden bg-white flex flex-col"
              >
                <div className="aspect-video overflow-hidden bg-slate-100 border-b border-slate-200">
                  <AcademicImage
                    src={facility.image}
                    alt={facility.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#8F6A24] mb-1.5">{facility.label}</p>
                    <h3 className="font-serif text-xl font-semibold text-[#0B2241]">
                      {facility.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                  <p className="mt-5 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    {facility.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Management Courses After 12th — Open to All Streams (10 BBA Specializations) */}
      <section className="py-16 lg:py-20 bg-[#F7F4EE] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#8F6A24] uppercase mb-2">
                Undergraduate Entry · Any 10+2 Stream
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B2241] leading-tight">
                Management Courses After 12th
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                Students completing Class 12 often assume they must remain strictly within
                traditional Mathematics, Science, Arts, or Commerce tracks. Yet structured
                undergraduate management degrees offer comparable career momentum with broader
                cross-industry versatility and lower entry congestion.
              </p>
              <p>
                Best of all, learners from <strong>any 10+2 stream</strong> can enroll in a
                three-year Bachelor of Business Administration (BBA) and build leadership,
                analytical, and commercial capability right from graduation.
              </p>
            </div>
          </div>

          <div
            data-testid="bba-after-12th-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            {BBA_AFTER_12TH_STREAMS.map((stream) => (
              <div
                key={stream.number}
                className="bg-white border border-slate-200 rounded-md p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs text-[#8F6A24] tabular-nums mb-1.5">
                    {stream.number}.
                  </p>
                  <h3 className="font-serif text-base font-semibold text-[#0B2241] leading-snug">
                    {stream.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{stream.focus}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Guide: PG Specializations, MBA Tracks, BBA & Career Roles */}
      <section id="management-pathways" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wider text-[#8F6A24] uppercase mb-2">
                Degree &amp; Career Directory
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B2241] leading-tight">
                BBA, MBA Specializations &amp; Management Career Tracks
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Compare degree durations, required skills, eligibility, employment areas, and job
                profiles across Construction Project Management, Supply Chain, Finance, HRM,
                International Business, and Banking Relationship Management.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
              Showing {filteredPathways.length} of {PG_AND_MANAGEMENT_PATHWAYS.length} tracks
            </span>
          </div>

          {/* Filter Tabs + Search Input */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
            <div
              role="group"
              aria-label="Filter programmes by level"
              className="flex flex-wrap items-center gap-1.5"
            >
              {PATHWAY_FILTERS.map((filter) => {
                const active = selectedCategory === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={() => setSelectedCategory(filter.key)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#0B2241] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-[#0B2241]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="pg-pathway-search" className="sr-only">
                Search management specializations and career tracks
              </label>
              <input
                id="pg-pathway-search"
                type="search"
                value={pathwayQuery}
                onChange={(e) => setPathwayQuery(e.target.value)}
                placeholder="Search (e.g. Supply Chain, Finance, HRM)..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-slate-300 rounded focus:border-[#0B2241] focus:outline-none"
              />
            </div>
          </div>

          {filteredPathways.length === 0 ? (
            <div className="py-12 text-center border border-slate-200 rounded-md bg-slate-50">
              <p className="text-sm text-slate-600">
                No specializations matched &ldquo;{pathwayQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setPathwayQuery('');
                }}
                className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-[#0B2241] rounded hover:bg-[#13315B]"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredPathways.map((item) => (
                <article
                  key={item.id}
                  data-testid={`pathway-card-${item.id}`}
                  className="border border-slate-200 rounded-md p-6 bg-white flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-medium text-[#8F6A24]">{item.levelLabel}</span>
                      <span className="font-mono tabular-nums">{item.duration}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B2241]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.overview}</p>

                    <dl className="pt-3 border-t border-slate-100 space-y-2.5 text-xs sm:text-sm">
                      <div>
                        <dt className="font-semibold text-slate-800 inline">Eligibility: </dt>
                        <dd className="text-slate-600 inline">{item.eligibility}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-800 inline">Core Skills: </dt>
                        <dd className="text-slate-600 inline">{item.skills.join(' · ')}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-800 inline">Job Profiles: </dt>
                        <dd className="text-slate-600 inline">{item.roles.join(' · ')}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-800 inline">
                          Employment Areas:{' '}
                        </dt>
                        <dd className="text-slate-600 inline">{item.sectors}</dd>
                      </div>
                      {item.illustrativeEmployers && (
                        <div>
                          <dt className="font-semibold text-slate-800 inline">
                            Hiring Landscape:{' '}
                          </dt>
                          <dd className="text-slate-600 inline">{item.illustrativeEmployers}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-500 font-normal">SMNIE Academic Guidance</span>
                    <Link
                      to={`/admissions?course=${encodeURIComponent(item.title)}`}
                      className="inline-flex items-center gap-1 text-[#0B2241] hover:text-[#8F6A24] transition-colors"
                    >
                      <span>Apply / Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Indicative Career Progression & Salary Benchmarks (INR LPA) */}
      <section className="py-16 lg:py-20 bg-[#F8F9FB] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#8F6A24] uppercase mb-2">
              Career Compensation Outlook
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B2241] leading-tight">
              Indicative Salary Progression Across Management Careers
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Reference annual compensation bands across Early Career, Mid-Level, and Senior
              management roles in India across BBA/International Business, Supply Chain Management,
              and Human Resource Management.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SALARY_BENCHMARKS.map((bench) => (
              <div
                key={bench.id}
                data-testid={`salary-card-${bench.id}`}
                className="bg-white border border-slate-200 rounded-md p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#8F6A24] font-medium mb-2">
                    <IndianRupee className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Indicative INR Bands</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#0B2241]">
                    {bench.trackTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">{bench.subtitle}</p>

                  <div className="mt-6 grid grid-cols-3 gap-2 pt-5 border-t border-slate-100">
                    <div>
                      <p className="text-[11px] text-slate-500 whitespace-nowrap">Early Salary</p>
                      <p className="mt-1 font-mono text-sm sm:text-[15px] font-semibold text-[#0B2241] tabular-nums whitespace-nowrap">
                        {bench.earlyLpa}
                      </p>
                    </div>
                    <div className="border-l border-slate-100 pl-2.5">
                      <p className="text-[11px] text-slate-500 whitespace-nowrap">Mid-Level</p>
                      <p className="mt-1 font-mono text-sm sm:text-[15px] font-semibold text-[#0B2241] tabular-nums whitespace-nowrap">
                        {bench.midLpa}
                      </p>
                    </div>
                    <div className="border-l border-slate-100 pl-2.5">
                      <p className="text-[11px] text-slate-500 whitespace-nowrap">Senior Salary</p>
                      <p className="mt-1 font-mono text-sm sm:text-[15px] font-semibold text-[#8F6A24] tabular-nums whitespace-nowrap">
                        {bench.seniorLpa}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                  {bench.notes}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-slate-500 leading-relaxed max-w-4xl">
            Note: Indicative annual salary benchmarks represent general industry market ranges in
            India and vary significantly based on employer scale, metropolitan location, prior
            experience, and individual performance.
          </p>
        </div>
      </section>

      {/* 6. Counselling & Direct Admission Enquiry */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#8F6A24] uppercase">
                PG Specialization &amp; Career Counselling
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0B2241] leading-tight">
                Speak With Our Admissions &amp; Academic Advisors
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether you are exploring the 2-year MBA in Construction Project Management (CPM),
                MBA in Supply Chain, Finance, HRM, or choosing the right BBA specialization after
                Class 12, our academic team is here to guide your admission pathway.
              </p>

              <div className="pt-2 space-y-3 border-t border-slate-200 text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-4 h-4 text-[#8F6A24] shrink-0" aria-hidden="true" />
                  <span>PG MBA (2 Years) · UG BBA After 12th (3 Years)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-[#8F6A24] shrink-0" aria-hidden="true" />
                  <span>Classroom, Training Hall &amp; Distance Learning Support</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to={`/admissions?course=${encodeURIComponent(
                    'MBA in Construction Project Management (CPM)'
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2241] hover:bg-[#13315B] rounded transition-colors"
                >
                  <span>Apply Online</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/management"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B2241] border border-slate-300 hover:border-[#0B2241] rounded transition-colors"
                >
                  <span>View BBA Digital Marketing</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F8F9FB] border border-slate-200 rounded-md p-6 sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-[#0B2241] mb-1">
                Request PG Specialization Prospectus &amp; Fee Details
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Submit your details to receive cohort intake dates, eligibility guidelines, and
                counselling assistance.
              </p>
              <EnquiryForm
                defaultType="course"
                defaultCourseName="MBA in Construction Project Management (CPM)"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
