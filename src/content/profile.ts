export type ProjectLinks = {
  repository?: string;
  demo?: string;
  image?: { path: string; alt: string };
};
export type Profile = {
  name: string;
  location: string;
  discipline: string;
  statement: string;
  intro: string;
  about: readonly string[];
  linkedIn: string;
  github?: string;
  email?: string;
  resume?: string;
  resumePreview?: { path: string; width: number; height: number };
  siteUrl?: string;
  jaidWebsite?: string;
  availability?: string;
  projectLinks: Partial<Record<string, ProjectLinks>>;
};

export const profile: Profile = {
  name: 'Minza Sadiq',
  location: 'Dubai, UAE',
  discipline: 'AI Engineering · Data Science · Machine Learning',
  statement: 'Intelligence, engineered.',
  intro:
    'I build AI systems that connect research, data and software, from agentic retrieval pipelines to evaluated machine learning models.',
  about: [
    'I’m an MSc Data Science graduate from Heriot-Watt University in Dubai and an Artificial Intelligence Intern at Moro Hub. My work brings together AI engineering, machine learning, natural language processing and full-stack development.',
    'I’m particularly interested in what makes an AI system trustworthy in practice: useful retrieval, transparent outputs, careful evaluation and governance built into the application. My projects span document intelligence, explainable prediction, recommendation and data analytics.',
  ],
  linkedIn: 'https://www.linkedin.com/in/minza-sadiq/',
  github: 'https://github.com/M1nza',
  email: 'minzasadique@gmail.com',
  resume: 'documents/MINZA_SADIQ_RESUME.pdf',
  resumePreview: { path: 'images/minza-sadiq-resume-preview.webp', width: 1191, height: 1684 },
  projectLinks: {},
};

export function contactLinks(person: Profile = profile) {
  return [
    { label: 'LinkedIn', href: person.linkedIn },
    ...(person.github ? [{ label: 'GitHub', href: person.github }] : []),
    ...(person.email ? [{ label: 'Email', href: `mailto:${person.email}` }] : []),
  ];
}

export function assetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
