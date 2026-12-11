export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  employmentType: string;
  period: string;
  duration: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  focus: string;
}

export interface CourseItem {
  code: string;
  title: string;
  institution: string;
}

export interface CreativeService {
  index: string;
  title: string;
  availability: string;
  description: string;
  deliverables: string;
}

export type SkillCategory =
  | 'All'
  | 'Engineering & Tools'
  | 'Research & Analytics'
  | 'Leadership & Operations';

export interface SkillGroup {
  category: Exclude<SkillCategory, 'All'>;
  items: string[];
}

export const PROFILE_PORTRAIT = '/src/assets/images/portrait_abrahimi_enhanced_1797002935120.jpg';

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'handshake-ai',
    role: 'AI Project Contributor',
    organization: 'Handshake AI',
    employmentType: 'Freelance',
    period: 'Dec 2025 – Present',
    duration: '1 yr 1 mo',
    location: 'United States · Remote',
    summary:
      'Design, benchmark, and evaluate structured AI reasoning tasks with objective scoring criteria and quality assurance workflows.',
    highlights: [
      'Design and review AI tasks with clear technical requirements and evaluation criteria',
      'Author structured prompts and rubrics supporting consistent, objective AI evaluations',
      'Verify task integrity using screen recordings and interim outputs',
      'Incorporate reviewer feedback to elevate accuracy, consistency, and task clarity',
    ],
  },
  {
    id: 'gmu-oscar',
    role: 'Research Assistant',
    organization: 'George Mason University — OSCAR',
    employmentType: 'Part-time',
    period: 'Jan 2022 – May 2023',
    duration: '1 yr 5 mos',
    location: 'Fairfax County, VA · Remote',
    summary:
      'Conducted institutional effectiveness research at the Office of Student Scholarship, Creative Activities, and Research (OSCAR), translating enrollment and survey data into actionable insights.',
    highlights: [
      'Cleaned, structured, and interpreted large scrambled datasets for institutional reporting',
      'Produced clear data visualizations and statistical summaries across multi-term cohorts',
      'Evaluated course-level student satisfaction via qualitative and quantitative poll analysis',
      'Analyzed university retention, dropout, and graduation trajectories across enrollment segments',
    ],
  },
  {
    id: 'samson-realtor',
    role: 'Virginia REALTOR®',
    organization: 'Samson Properties',
    employmentType: 'Licensed Advisor',
    period: 'Active Practice',
    duration: 'Northern Virginia',
    location: '4500 Pond Way STE 100, Woodbridge, VA 22192',
    summary:
      'Advise residential buyers, sellers, and investors across Woodbridge, Fairfax, and Prince William County with data-driven pricing and attentive client representation.',
    highlights: [
      'Guide families through competitive residential acquisitions, inspections, and closing timelines',
      'Prepare micro-neighborhood comparative market analyses and listing strategies',
      'Combine analytical problem-solving with clear, responsive client communication',
    ],
  },
];

export const EDUCATION_RECORDS: EducationEntry[] = [
  {
    id: 'gmu-ms',
    institution: 'George Mason University — College of Engineering and Computing',
    degree: 'Master’s Student in Bioengineering',
    period: 'Graduate Studies',
    focus: 'Engineering, medicine, healthcare technology, and translational patient care innovation',
  },
  {
    id: 'gmu-bs',
    institution: 'George Mason University — College of Engineering and Computing',
    degree: 'Bachelor of Science (BS), Bioengineering and Biomedical Engineering',
    period: 'Aug 2021 – May 2026',
    focus: 'Engineering and Project Management · Prototyping, MATLAB modeling, and quantitative methods',
  },
  {
    id: 'afghan-turk',
    institution: 'Afghan-Turk High School',
    degree: 'High School Diploma',
    period: '2006 – 2017',
    focus: 'Foundational STEM and multilingual academic preparation',
  },
];

export const PROSTHETIC_PROJECT = {
  title: 'Prosthetic Hand Project at George Mason University',
  period: 'Jan 2023 – Apr 2023',
  association: 'George Mason University — College of Engineering and Computing',
  summary:
    'Collaborated within a four-member bioengineering team over four months to design, fabricate, and test a functional mechanical prosthetic hand.',
  pillars: [
    {
      label: 'Materials & Fabrication',
      detail:
        'Combined plastic and metal structural components with 3D printing technology to produce durable, lightweight mechanical assemblies.',
    },
    {
      label: 'Design & MATLAB Optimization',
      detail:
        'Modeled and optimized mechanical linkage geometry and functional actuation in MATLAB for precision and repeatability.',
    },
    {
      label: 'Rapid Prototyping & Testing',
      detail:
        'Iterated physical tolerances through hands-on material science evaluation, mechanical assembly, and bench testing.',
    },
    {
      label: 'Timeline & Team Delivery',
      detail:
        'Managed milestone schedules, resource allocation, and technical documentation across a four-month academic build cycle.',
    },
  ],
};

export const VOLUNTEERING_RECORD = {
  role: 'Patient Support Volunteer',
  organization: 'Inova Fairfax Hospital',
  period: 'Jan 2022 – Aug 2022 · 8 mos',
  summary:
    'Supported clinical teams, patients, and hospital operations in an acute-care environment alongside undergraduate bioengineering coursework.',
  responsibilities: [
    'Patient Support: Assisted patients directly, prioritizing comfort, clear communication, and a calm clinical experience.',
    'Staff Support: Partnered with medical and administrative personnel on daily coordination and logistical efficiency.',
    'Retail & Operations: Managed hospital retail inventory, customer assistance, and organized supply workflows.',
  ],
};

export const COURSES: CourseItem[] = [
  {
    code: 'MATH214',
    title: 'Advanced Differential Equations',
    institution: 'GMU College of Engineering and Computing',
  },
  {
    code: 'MATH113 · 114 · 213',
    title: 'Calculus I, II & III',
    institution: 'GMU College of Engineering and Computing',
  },
  {
    code: 'MATH203',
    title: 'Linear Algebra',
    institution: 'GMU College of Engineering and Computing',
  },
  {
    code: 'STAT250 · 350',
    title: 'Introductory Statistics I & II',
    institution: 'GMU College of Engineering and Computing',
  },
  {
    code: 'CS112',
    title: 'Python Programming Language',
    institution: 'GMU College of Engineering and Computing',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Engineering & Tools',
    items: [
      'Biomedical Engineering',
      'Prosthetic Design',
      '3D Printing',
      'Rapid Prototyping',
      'MATLAB',
      'Python Programming',
      'Mechanical Engineering',
      'Materials Science',
      'Design Optimization',
      'Product Development',
      'Technical Documentation',
      'Microsoft Excel',
    ],
  },
  {
    category: 'Research & Analytics',
    items: [
      'Data Analytics',
      'Data Visualization',
      'Statistical Analysis',
      'Quantitative Research',
      'Qualitative Research',
      'Research Methodology',
      'Survey Analysis',
      'Report Writing',
      'Critical Thinking',
      'Problem Solving',
      'Attention to Detail',
    ],
  },
  {
    category: 'Leadership & Operations',
    items: [
      'Project Management',
      'Team Leadership',
      'Team Collaboration',
      'Performance Management',
      'Supply Chain Coordination',
      'Warehouse Operations',
      'Workplace Safety Management',
      'Interpersonal Communication',
      'Customer Service',
      'Conflict Prevention',
      'Personal Branding',
      'Training',
    ],
  },
];

export const CREATIVE_SERVICES: CreativeService[] = [
  {
    index: '01',
    title: '3D Design',
    availability: 'Remote or In-Person · Fairfax, VA',
    description:
      'Precision 3D CAD modeling, architectural massing concepts, and functional component prototyping rooted in biomedical engineering fabrication.',
    deliverables: 'CAD assemblies · Print-ready meshes · Spatial visualization renders',
  },
  {
    index: '02',
    title: 'Interior Design',
    availability: 'Remote or In-Person · Northern Virginia',
    description:
      'Room flow planning, material palettes, and residential staging concepts informed by buyer preferences across Fairfax and Prince William homes.',
    deliverables: 'Furniture layout plans · Finish boards · Pre-listing staging guidance',
  },
  {
    index: '03',
    title: 'Landscape Design',
    availability: 'In-Person · Fairfax & Woodbridge, VA',
    description:
      'Outdoor living composition, walkway geometry, and curb-appeal planting concepts tailored to Northern Virginia residential properties.',
    deliverables: 'Site concept layouts · Hardscape zoning · Exterior curb-appeal plans',
  },
  {
    index: '04',
    title: 'Event Photography',
    availability: 'In-Person · Fairfax & D.C. Metro',
    description:
      'Documentary and editorial coverage for academic milestones, community gatherings, private celebrations, and architectural spaces.',
    deliverables: 'Curated high-resolution gallery · Color-calibrated edits · Rapid delivery',
  },
  {
    index: '05',
    title: 'Video Editing',
    availability: 'Remote or In-Person',
    description:
      'Clean narrative assembly, pacing, color grading, and crisp sound synchronization for property walkthroughs, project reels, and events.',
    deliverables: '4K mastered cuts · Social & web aspect ratios · Motion titles',
  },
];
