export type Profile = {
  name: string;
  location: string;
  discipline: string;
  intro: string;
  about: readonly string[];
  linkedIn: string;
  github?: string;
  email?: string;
  resume?: string;
  resumePreview?: { path: string; width: number; height: number };
  siteUrl?: string;
};

export const profile: Profile = {
  name: 'Minza Sadiq',
  location: 'Dubai, UAE',
  discipline: 'Artificial Intelligence & Data Science',
  intro:
    'I develop AI systems, machine learning models and software applications, from preparing data and evaluating models to integrating them into tools people can use.',
  about: [
    'I completed an MSc in Data Science at Heriot-Watt University in Dubai after a BSc in Computer Science at the University of Calicut. At Moro Hub, I worked on document retrieval, cited answers and verification for on-premises AI.',
    'My research and software work span explainable prediction, natural language processing, analytics and application development. I look at how a result was measured and what a user can verify from the evidence.',
  ],
  linkedIn: 'https://www.linkedin.com/in/minza-sadiq/',
  github: 'https://github.com/M1nza',
  email: 'minzasadique@gmail.com',
  resume: 'documents/MINZA_SADIQ_RESUME.pdf',
  resumePreview: { path: 'images/minza-sadiq-resume-preview.webp', width: 1191, height: 1684 },
  siteUrl: 'https://m1nza.github.io/website/',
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
