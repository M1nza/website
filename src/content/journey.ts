export type Role = {
  id: string;
  company: string;
  title: string;
  type: string;
  location?: string;
  start: string;
  period: string;
  summary: string;
  project?: string;
  details: string[];
  technologies: string[];
};
export const experience: Role[] = [
  {
    id: 'moro-hub',
    company: 'Moro Hub',
    title: 'Artificial Intelligence Intern',
    type: 'Internship',
    location: 'Dubai, UAE',
    start: '2026-09',
    period: 'September – December 2026',
    project: 'healthcare-agentic-intelligence',
    summary:
      'On-premises agentic AI for document intelligence, retrieval and evidence-backed reasoning.',
    details: [
      'Developed hybrid retrieval and cited multi-document reasoning with Python, FastAPI, Qdrant and Ollama.',
      'Implemented role-based access and response verification, and tested retrieval and answer workflows before on-premises Docker deployment.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Docker',
      'Qdrant',
      'Ollama',
      'LLMs',
      'RAG',
      'Agentic AI',
      'BM25',
      'AI Governance',
      'Model Evaluation',
      'Git',
      'GitHub',
      'pytest',
    ],
  },
  {
    id: 'jaid-solutions',
    company: 'JAiD Solutions',
    title: 'Web Developer & Administrator',
    type: 'Freelance',
    location: 'Dubai, UAE',
    start: '2026-04',
    period: 'Started April 2026',
    summary:
      'Company website development and ongoing technical administration during the engagement.',
    details: [
      'Developed and maintained the company website, including content updates and changes to site functionality.',
      'Worked with leadership to translate business requests into website updates. The company project is private.',
    ],
    technologies: ['React.js'],
  },
  {
    id: 'regional-technologies',
    company: 'Regional Technologies',
    title: 'Software Engineer Intern',
    type: 'Internship',
    start: '2024-08',
    period: 'August 2024 – March 2025',
    project: 'autoweave',
    summary: 'Full-stack application development with an AI-assisted car design and order workflow.',
    details: [
      'Built Django and Flutter application flows using SQL and Python. Integrated AI-assisted car design generation using Hugging Face models.',
      'Worked on authentication and order automation. The public AutoWeave checkout covers the client screens and templates.',
    ],
    technologies: ['Python', 'Django', 'Flutter', 'SQL', 'Hugging Face'],
  },
];

type Milestone = {
  id: string;
  title: string;
  institution: string;
  start: string;
  period: string;
  detail?: string;
  href?: string;
  project?: string;
  credential?: string;
};
export const education: Milestone[] = [
  {
    id: 'msc',
    title: 'MSc Data Science',
    institution: 'Heriot-Watt University, Dubai',
    start: '2025-09',
    period: 'September 2025 – September 2026',
    detail:
      'Machine learning, NLP, big data, neural networks, statistical modelling, computational intelligence and explainable AI.',
    project: 'cardiovascular-risk',
  },
  {
    id: 'bsc',
    title: 'BSc Computer Science',
    institution: 'University of Calicut',
    start: '2022-09',
    period: 'September 2022 – April 2025',
  },
];
export const certifications: Milestone[] = [
  {
    id: 'google-data-analytics',
    title: 'Google Data Analytics Professional Certificate',
    institution: 'Google',
    start: '2024-10',
    period: 'October 2024',
    href: 'https://www.credly.com/badges/b3f204a3-0f2f-40fb-812e-9f5207c51c19/linked_in_profile',
  },
  {
    id: 'analytics-excel',
    title: 'Business Analytics with Excel',
    institution: 'Johns Hopkins University',
    start: '2024-04',
    period: 'April 2024',
    href: 'https://www.coursera.org/account/accomplishments/records/MBG95FKAJT4U',
  },
  {
    id: 'excel-power-bi',
    title: 'From Excel to Power BI',
    institution: 'Knowledge Accelerators',
    start: '2024-04',
    period: 'April 2024',
    href: 'https://www.coursera.org/account/accomplishments/verify/DTRDJVCQHXGH',
    credential: 'DTRDJVCQHXGH',
  },
];

export const journey = [
  ...experience.map((role) => ({
    id: role.id,
    title: role.title,
    institution: role.company,
    start: role.start,
    period: role.period,
    detail: role.summary,
    href: `#${role.id}`,
    type: 'Experience' as const,
  })),
  ...education.map((entry) => ({ ...entry, type: 'Education' as const })),
  ...certifications.map((entry) => ({ ...entry, type: 'Certifications' as const })),
].sort((a, b) => b.start.localeCompare(a.start));
