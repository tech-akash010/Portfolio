export interface TimelineMilestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  tags: string[];
}

export interface OrganizationRoleItem {
  title: string;
  employmentType: string;
  period: string;
  duration?: string;
  description: string;
  skills: string[];
}

export type OrganizationLogoStyle = 'square-light' | 'square-dark' | 'wide-dark';

export interface ExperienceOrganization {
  id: string;
  organization: string;
  shortCode: string;
  logoUrl?: string;
  logoStyle?: OrganizationLogoStyle;
  accentColor: string;
  totalPeriod: string;
  location: string;
  roles: OrganizationRoleItem[];
}

export interface PersonalInterest {
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  iconName: string;
}

export const journeyTimeline: TimelineMilestone[] = [
  {
    year: '2024',
    title: 'Foundations & Academic Genesis',
    subtitle: 'Started B.Tech in Computer Science & Engineering',
    description: 'Enrolled at the Academy of Technology. Immersed in foundational computing: C programming, data structures, discrete mathematics, and fundamental principles of software architecture.',
    status: 'completed',
    tags: ['C Programming', 'Data Structures', 'Linux', 'Academic Honors']
  },
  {
    year: '2025',
    title: 'The Dual Intersection: Code × Design',
    subtitle: 'Exploring programming, graphic design, and community activities',
    description: 'Began weaving together engineering and visual communication. Dove deep into React, TypeScript, and modern UI systems while creating experimental Swiss posters and taking an active leadership role in tech student clubs.',
    status: 'completed',
    tags: ['React', 'TypeScript', 'Figma', 'Poster Design', 'GDG Campus']
  },
  {
    year: '2026',
    title: 'Maturity, Leadership & Real-World Building',
    subtitle: 'Building digital experiences, refining technical skills & leading community initiatives',
    description: 'Developing high-impact web applications, building AI learning platforms like Structo, organizing large-scale developer workshops with GDG On Campus, and crafting art-directed digital identities.',
    status: 'in-progress',
    tags: ['Full-Stack Engineering', 'Design Systems', 'Open Source', 'Community Leadership']
  },
  {
    year: '2028',
    title: 'B.Tech Graduation & Future Horizons',
    subtitle: 'Expected graduation year — Academy of Technology',
    description: 'Completing the undergraduate degree in Computer Science and Engineering, equipped with a comprehensive dual skillset bridging creative direction, systems engineering, and innovative product thinking.',
    status: 'upcoming',
    tags: ['Graduation', 'B.Tech CSE', 'Industry Impact', 'Innovation']
  }
];

export const experienceAndLeadership: ExperienceOrganization[] = [
  {
    id: 'google-developer-on-campus-aot',
    organization: 'Google Developer on Campus AOT',
    shortCode: 'GDG',
    logoUrl: 'https://raw.githubusercontent.com/tech-akash010/portfolio-assets/5bc97fdb4168bda5e7c3355d885d0ba2384fe1e0/logo_main_light_1x1.png',
    logoStyle: 'square-light',
    accentColor: '#35a7ff',
    totalPeriod: 'Sep 2025 — Present · 1 yr 4 mos',
    location: 'Academy of Technology, West Bengal',
    roles: [
      {
        title: 'Lead Organizer',
        employmentType: 'Leadership',
        period: 'Nov 2026 — Present',
        duration: '2 mos',
        description:
          'Leading campus developer community operations, flagship workshops, speaker coordination, and overall creative & technical direction.',
        skills: ['Community Leadership', 'Event Operations', 'Creative Direction', 'Public Speaking'],
      },
      {
        title: 'Designer',
        employmentType: 'Core Team',
        period: 'Sep 2025 — Nov 2026',
        duration: '1 yr 3 mos',
        description:
          'Designed campaign visuals, speaker cards, event posters, and digital assets across campus developer meetups and study jams.',
        skills: ['Visual Identity', 'Figma', 'Editorial Posters', 'UI Design'],
      },
    ],
  },
  {
    id: 'sccse',
    organization: 'SCCSE (Student Chapter CSE)',
    shortCode: 'SC',
    logoUrl: 'https://raw.githubusercontent.com/tech-akash010/portfolio-assets/5bc97fdb4168bda5e7c3355d885d0ba2384fe1e0/fabicon%201.png',
    logoStyle: 'square-dark',
    accentColor: '#fca311',
    totalPeriod: 'Aug 2026 — Present · 5 mos',
    location: 'Academy of Technology, West Bengal',
    roles: [
      {
        title: 'Design Lead',
        employmentType: 'Leadership',
        period: 'Nov 2026 — Present',
        duration: '2 mos',
        description:
          'Directing visual identity, event branding, poster systems, and UI/UX collateral for departmental workshops, technical sessions, and student initiatives.',
        skills: ['Design Direction', 'Brand Systems', 'Figma', 'Poster Design'],
      },
      {
        title: 'Design Member',
        employmentType: 'Core Team',
        period: 'Aug 2026 — Nov 2026',
        duration: '4 mos',
        description:
          'Crafted social creatives, typography layouts, and promotional graphics supporting chapter announcements and campus tech events.',
        skills: ['Visual Design', 'Typography', 'Social Collateral'],
      },
    ],
  },
  {
    id: 'algorand-blockchain-club',
    organization: 'Algorand Blockchain Club',
    shortCode: 'AL',
    logoUrl: 'https://raw.githubusercontent.com/tech-akash010/portfolio-assets/5bc97fdb4168bda5e7c3355d885d0ba2384fe1e0/LOGO%20white.png',
    logoStyle: 'wide-dark',
    accentColor: '#4ad66d',
    totalPeriod: 'Sep 2026 — Present · 4 mos',
    location: 'West Bengal, India',
    roles: [
      {
        title: 'Design Lead',
        employmentType: 'Leadership',
        period: 'Sep 2026 — Present',
        duration: '4 mos',
        description:
          'Shaping web3 visual storytelling, educational deck design, and brand identity for blockchain sessions and builder meetups.',
        skills: ['Design Systems', 'Presentation Design', 'Brand Identity', 'Figma'],
      },
    ],
  },
  {
    id: 'innovatex-engineers-community',
    organization: 'InnovateX Engineers Community',
    shortCode: 'IX',
    logoUrl: 'https://raw.githubusercontent.com/tech-akash010/portfolio-assets/5bc97fdb4168bda5e7c3355d885d0ba2384fe1e0/logo%20white%20transparent%206kx6k%203.png',
    logoStyle: 'wide-dark',
    accentColor: '#fca311',
    totalPeriod: 'Jun 2026 — Present · 7 mos',
    location: 'India · Remote',
    roles: [
      {
        title: 'Design Lead',
        employmentType: 'Leadership',
        period: 'Jun 2026 — Present',
        duration: '7 mos',
        description:
          'Leading community brand systems, web interface prototypes, and visual campaigns for engineering discussions and collaborative hack events.',
        skills: ['UI/UX Design', 'Design Direction', 'Figma', 'Visual Systems'],
      },
    ],
  },
];

export const educationDetails = {
  institution: 'Academy of Technology',
  degree: 'Bachelor of Technology (B.Tech)',
  major: 'Computer Science and Engineering',
  period: '2024 — 2028',
  location: 'West Bengal, India',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming (C++ / Java)',
    'Computer Organization & Architecture',
    'Discrete Mathematics & Graph Theory',
    'Database Management Systems',
    'Operating Systems & Shell Scripting',
    'Web Engineering & Software Design'
  ],
  highlights: [
    'Active participant in coding hackathons and departmental exhibitions',
    'Maintained strong academic standing across foundational engineering curricula',
    'Bridged technical course assignments with modern visual documentation standards'
  ]
};

export const personalInterests: PersonalInterest[] = [
  {
    title: 'Travel & Cartography',
    subtitle: 'Exploring highways and mountain terrains',
    description: 'Drawn to road trips, winding passes, and the quiet beauty of uncharted routes—stories captured across my RayOfRoads travel channel and website.',
    tag: 'EXPLORATION',
    iconName: 'Compass'
  },
  {
    title: 'Content & Visual Media',
    subtitle: 'Curating stories through photography & film',
    description: 'Experimenting with framing, color temperature, and micro-documentaries capturing street life, architecture, and technology culture.',
    tag: 'CREATIVE',
    iconName: 'Camera'
  },
  {
    title: 'Cars & Motorcycle Engineering',
    subtitle: 'Mechanical rhythm and industrial design',
    description: 'Deep appreciation for aerodynamic curves, combustion acoustics, and the precision engineering of performance vehicles.',
    tag: 'MACHINERY',
    iconName: 'Gauge'
  },
  {
    title: 'Cinema & Speculative Fiction',
    subtitle: 'Editorial storytelling and cinematic world-building',
    description: 'Captivated by films with strong art direction (Blade Runner 2049, Interstellar, Wes Anderson palettes) and high-concept sci-fi narratives.',
    tag: 'INSPIRATION',
    iconName: 'Film'
  },
  {
    title: 'Emerging Technology',
    subtitle: 'AI agents, spatial interfaces & creative tooling',
    description: 'Constantly tracking generative models, autonomous code agents, micro-hardware, and new paradigms in human-computer interaction.',
    tag: 'INNOVATION',
    iconName: 'Cpu'
  }
];

