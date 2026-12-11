import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COURSES,
  EDUCATION_RECORDS,
  EXPERIENCES,
  PROSTHETIC_PROJECT,
  SKILL_GROUPS,
  SkillCategory,
  VOLUNTEERING_RECORD,
} from '../data/profileData';

type EngineeringTab = 'experience' | 'project' | 'education' | 'skills';

const TABS: { id: EngineeringTab; label: string }[] = [
  { id: 'experience', label: 'Experience' },
  { id: 'project', label: 'Prosthetic Hand Project' },
  { id: 'education', label: 'Education & Clinical' },
  { id: 'skills', label: 'Coursework & Skills' },
];

const SKILL_FILTERS: SkillCategory[] = [
  'All',
  'Engineering & Tools',
  'Research & Analytics',
  'Leadership & Operations',
];

export function EngineeringSection() {
  const [activeTab, setActiveTab] = useState<EngineeringTab>('experience');
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('All');

  const visibleSkillGroups =
    skillFilter === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === skillFilter);

  return (
    <section
      id="engineering"
      className="bg-[#F1F5F9] text-slate-900 border-b border-slate-200 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-slate-200"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0D5C75]">
              George Mason University · Handshake AI · Inova Fairfax Hospital
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#0F233C] mt-2 text-balance">
              Biomedical Engineering, Research &amp; AI Evaluation
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Bridging quantitative research, medical device prototyping, clinical hospital
              volunteering, and structured AI evaluation across academic and industry settings.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Engineering and academic background"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start xl:self-auto shrink-0 shadow-xs"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? 'text-white' : 'text-slate-600 hover:text-[#0F233C]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="engineering-tab-indicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-gradient-to-r from-[#0F233C] to-[#0D5C75]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Tab 1: Experience */}
          {activeTab === 'experience' && (
            <motion.div
              key="tab-experience"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="pt-10 grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {EXPERIENCES.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="bg-white border border-slate-200 hover:border-[#0D5C75]/50 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-colors duration-200 shadow-xs"
                >
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-slate-100">
                      <span className="text-xs font-semibold text-[#0D5C75] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span className="text-xs text-slate-500 tabular-nums">
                        {exp.period} · {exp.duration}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-medium text-[#0F233C]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#0D5C75] mt-1">
                        {exp.organization} · {exp.employmentType}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{exp.location}</p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{exp.summary}</p>

                    <ul className="space-y-2 pt-3 border-t border-slate-100">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-3 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-px before:bg-[#0D5C75]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}

          {/* Tab 2: Prosthetic Hand Project */}
          {activeTab === 'project' && (
            <motion.div
              key="tab-project"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 shadow-xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#0D5C75] tabular-nums">
                      {PROSTHETIC_PROJECT.period} · {PROSTHETIC_PROJECT.association}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#0F233C]">
                      {PROSTHETIC_PROJECT.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                      {PROSTHETIC_PROJECT.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                    {PROSTHETIC_PROJECT.pillars.map((pillar, i) => (
                      <div key={pillar.label} className="space-y-1.5">
                        <p className="text-xs font-semibold text-[#0D5C75] tabular-nums">
                          0{i + 1}. {pillar.label}
                        </p>
                        <p className="text-sm text-slate-600 leading-relaxed">{pillar.detail}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-slate-500 pt-4 border-t border-slate-100">
                    Core Stack: MATLAB · 3D Printing · Plastic &amp; Metal Fabrication · Rapid
                    Prototyping · Materials Science · Mechanical Design Optimization
                  </p>
                </div>

                {/* Animated Kinematic Prosthetic Hand CAD Blueprint */}
                <div className="lg:col-span-5 bg-[#0F233C] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span className="text-sky-300 font-medium">Kinematic Assembly Study</span>
                    <span className="tabular-nums">4-Month Team Build</span>
                  </div>

                  <svg
                    viewBox="0 0 360 280"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Schematic diagram of articulated mechanical prosthetic hand linkage"
                    className="w-full h-auto"
                  >
                    <line x1="20" y1="240" x2="340" y2="240" stroke="#1E3A5F" strokeWidth="1" />
                    <line
                      x1="20"
                      y1="40"
                      x2="340"
                      y2="40"
                      stroke="#1E3A5F"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="180"
                      y1="20"
                      x2="180"
                      y2="260"
                      stroke="#1E3A5F"
                      strokeDasharray="4 4"
                    />

                    <motion.path
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      d="M135 240L145 175H215L225 240H135Z"
                      fill="#163154"
                      stroke="#7DD3FC"
                      strokeWidth="1.8"
                    />
                    <rect
                      x="148"
                      y="156"
                      width="64"
                      height="19"
                      rx="3"
                      fill="#1C3D68"
                      stroke="#E2E8F0"
                      strokeWidth="1.5"
                    />

                    <motion.path
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
                      d="M138 156L132 108C132 100 138 94 146 94H214C222 94 228 100 228 108L222 156H138Z"
                      fill="#132B49"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                    />

                    <line x1="158" y1="175" x2="150" y2="94" stroke="#7DD3FC" strokeOpacity="0.6" strokeWidth="1.4" />
                    <line x1="173" y1="175" x2="170" y2="94" stroke="#7DD3FC" strokeOpacity="0.6" strokeWidth="1.4" />
                    <line x1="189" y1="175" x2="190" y2="94" stroke="#7DD3FC" strokeOpacity="0.6" strokeWidth="1.4" />
                    <line x1="204" y1="175" x2="210" y2="94" stroke="#7DD3FC" strokeOpacity="0.6" strokeWidth="1.4" />

                    <motion.line
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.25 }}
                      x1="148"
                      y1="94"
                      x2="145"
                      y2="48"
                      stroke="#FFFFFF"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <circle cx="147" cy="70" r="3.8" fill="#7DD3FC" stroke="#0F233C" strokeWidth="1.2" />

                    <motion.line
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.32 }}
                      x1="170"
                      y1="94"
                      x2="170"
                      y2="38"
                      stroke="#FFFFFF"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <circle cx="170" cy="64" r="3.8" fill="#7DD3FC" stroke="#0F233C" strokeWidth="1.2" />

                    <motion.line
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.39 }}
                      x1="192"
                      y1="94"
                      x2="195"
                      y2="46"
                      stroke="#FFFFFF"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <circle cx="193" cy="68" r="3.8" fill="#7DD3FC" stroke="#0F233C" strokeWidth="1.2" />

                    <motion.line
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.45 }}
                      x1="213"
                      y1="94"
                      x2="220"
                      y2="58"
                      stroke="#FFFFFF"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <circle cx="216" cy="74" r="3.4" fill="#7DD3FC" stroke="#0F233C" strokeWidth="1.2" />

                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6, delay: 0.35 }}
                      d="M135 138L102 115L92 92"
                      stroke="#FFFFFF"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="135" cy="138" r="4.2" fill="#7DD3FC" stroke="#0F233C" strokeWidth="1.2" />
                    <circle cx="102" cy="115" r="3.6" fill="#7DD3FC" stroke="#0F233C" strokeWidth="1.2" />

                    <text x="240" y="70" fill="#E2E8F0" fontSize="10" fontFamily="sans-serif">
                      3D-Printed Phalanges
                    </text>
                    <text x="240" y="132" fill="#E2E8F0" fontSize="10" fontFamily="sans-serif">
                      Hybrid Metal / Polymer
                    </text>
                    <text x="240" y="198" fill="#7DD3FC" fontSize="10" fontFamily="sans-serif">
                      MATLAB Linkage Model
                    </text>
                  </svg>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    Functional mechanical actuation integrating custom 3D-printed housings, metallic
                    hardware pins, and MATLAB-verified linkage geometry.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Tab 3: Education & Clinical Volunteering */}
          {activeTab === 'education' && (
            <motion.div
              key="tab-education"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 shadow-xs">
                {EDUCATION_RECORDS.map((edu, index) => (
                  <div key={edu.id} className="p-6 sm:p-7 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0D5C75] tabular-nums">
                        0{index + 1}. {edu.period}
                      </span>
                      <span className="text-xs text-slate-500">{edu.institution}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#0F233C]">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{edu.focus}</p>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4 shadow-xs">
                <div>
                  <p className="text-xs font-semibold text-[#0D5C75] tabular-nums">
                    Clinical Volunteering · {VOLUNTEERING_RECORD.period}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-[#0F233C] mt-1">
                    {VOLUNTEERING_RECORD.role}
                  </h3>
                  <p className="text-sm font-medium text-slate-600 mt-0.5">
                    {VOLUNTEERING_RECORD.organization}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {VOLUNTEERING_RECORD.summary}
                </p>

                <ul className="space-y-2.5 pt-3 border-t border-slate-200">
                  {VOLUNTEERING_RECORD.responsibilities.map((line) => (
                    <li
                      key={line}
                      className="text-sm text-slate-600 leading-relaxed pl-3 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-px before:bg-[#0D5C75]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {/* Tab 4: Coursework & Skills */}
          {activeTab === 'skills' && (
            <motion.div
              key="tab-skills"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="pt-10 space-y-8"
            >
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-[#0F233C]">
                      Technical &amp; Professional Competencies
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Verified across George Mason University engineering, OSCAR research, and client advisory
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md self-start sm:self-auto">
                    {SKILL_FILTERS.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSkillFilter(cat)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                          skillFilter === cat
                            ? 'bg-gradient-to-r from-[#0F233C] to-[#0D5C75] text-white'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="divide-y divide-slate-200">
                  {visibleSkillGroups.map((group) => (
                    <div
                      key={group.category}
                      className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                    >
                      <p className="md:col-span-3 text-xs font-semibold text-[#0D5C75]">
                        {group.category}
                      </p>
                      <p className="md:col-span-9 text-sm text-slate-700 leading-relaxed">
                        {group.items.join('  ·  ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
                <h3 className="font-display text-2xl font-medium text-[#0F233C] pb-5 border-b border-slate-200">
                  Selected Quantitative &amp; Computing Coursework
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-6">
                  {COURSES.map((course) => (
                    <div key={course.code} className="space-y-1">
                      <p className="text-xs font-semibold text-[#0D5C75] tabular-nums">
                        {course.code}
                      </p>
                      <p className="text-sm font-medium text-[#0F233C]">{course.title}</p>
                      <p className="text-xs text-slate-500">{course.institution}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
