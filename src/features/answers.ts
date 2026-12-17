import { profile, contactLinks } from '../content/profile';
import { education, experience, journey } from '../content/journey';
import { featuredProjects, projects, projectHref, type Project } from '../content/projects';
import { capabilities } from '../content/skills';
import { normalise } from './catalogue';

export type Source = { label: string; href: string };
export type Answer = { text: string; sources: Source[] };

export const prompts = [
  'What AI experience does Minza have?',
  'What was her dissertation ROC-AUC?',
  'Has she built full-stack applications?',
  'Which projects use NLP?',
];

const projectSource = (project: Project) => ({ href: projectHref(project.id), label: project.short });
const roleSource = (role: (typeof experience)[number]) => ({
  href: `#${role.id}`,
  label: role.company,
});
const fromProject = (project: Project): Answer => ({
  text: [
    project.summary,
    project.outcome,
    ...(project.id === 'cardiovascular-risk'
      ? [
          project.metrics?.map((metric) => `${metric.label}: ${metric.value}`).join(' · '),
          project.limits,
        ]
      : []),
  ]
    .filter(Boolean)
    .join('\n\n'),
  sources: [projectSource(project)],
});
const unknown: Answer = {
  text: 'I couldn’t find that in Minza’s portfolio. Try asking about a technology, one of her projects, her experience, education or contact links.',
  sources: [
    { label: 'Project catalogue', href: '#catalogue' },
    { label: 'Contact', href: '#contact' },
  ],
};

export function answerQuestion(question: string): Answer {
  const q = normalise(question);
  const [moro, , regional] = experience;
  const [agentic, clinical, review] = featuredProjects;
  if (!q) return unknown;
  if (/\b(?:email|contact|reach|linkedin)\b/.test(q))
    return {
      text: `You can reach Minza through ${contactLinks()
        .filter((link) => link.label !== 'GitHub')
        .map((link) => link.label)
        .join(' or ')}.`,
      sources: [
        { label: 'Contact options', href: '#contact' },
        ...contactLinks().filter((link) => link.label !== 'GitHub'),
      ],
    };
  if (/\broc[ .-]*auc\b/.test(q) && clinical.metrics) {
    return {
      text: `${clinical.metrics
        .slice(0, 2)
        .map(({ label, value }) => `${label}: ${value}`)
        .join(
          '\n',
        )}\n\nThe scores describe different tasks: coronary artery disease diagnosis and heart failure mortality prognosis. External clinical validation is required.`,
      sources: [projectSource(clinical)],
    };
  }
  if (/\b(?:resume|cv)\b/.test(q))
    return {
      text: profile.resume
        ? 'Minza’s resume is available to preview, download or open in a new tab.'
        : 'Minza’s career summary is available on this site.',
      sources: [{ label: profile.resume ? 'View resume' : 'Career summary', href: '#resume' }],
    };
  if (/\bgithub\b/.test(q) && !/\b(?:projects|skills|used|uses)\b/.test(q))
    return {
      text: profile.github
        ? 'Minza’s GitHub profile is linked below.'
        : 'The contact section has Minza’s public professional links.',
      sources: [
        { label: 'Contact', href: '#contact' },
        ...(profile.github ? [{ label: 'GitHub', href: profile.github }] : []),
      ],
    };
  if (/\b(?:dissertation|roc.?auc|cardiovascular|jaccard|heart failure|calibrat\w*)\b/.test(q))
    return fromProject(clinical);
  if (
    /\b(?:67.9|rating classification|google maps|review|lstm)\b/.test(q) &&
    !/\bwhich projects\b/.test(q)
  )
    return fromProject(review);
  if (/\b(?:healthcare agentic|strongest|flagship|best project)\b/.test(q))
    return fromProject(agentic);
  if (
    /\b(?:moro hub|internship|llms?|rag|hybrid retrieval|agentic ai|ai experience|artificial intelligence experience)\b/.test(
      q,
    ) &&
    !/regional/.test(q) &&
    !/\bprojects\b/.test(q)
  )
    return {
      text: `${moro.title} at ${moro.company} · ${moro.period}. ${moro.summary}\n\n${moro.details.slice(1, 4).join(' ')}`,
      sources: [roleSource(moro), projectSource(agentic)],
    };
  if (/\b(?:full stack|regional technologies|order flow)\b/.test(q))
    return {
      text: `At ${regional.company}, Minza worked on a full-stack platform using Django, Flutter, SQL and Python. ${regional.details[1]} ${regional.details[2]}`,
      sources: [
        roleSource(regional),
        { label: 'Full-stack and backend projects', href: '#catalogue' },
      ],
    };
  if (/\b(?:machine learning results|model results|model performance)\b/.test(q))
    return {
      text: [clinical, review]
        .map((project) =>
          project.metrics
            ?.slice(0, project === clinical ? 2 : 1)
            .map(({ value, label }) => `${value} ${label}`)
            .join(' · '),
        )
        .join('\n\n'),
      sources: [projectSource(clinical), projectSource(review)],
    };
  if (/\b(?:who is|about (?:her|minza)|where.*based|location)\b/.test(q))
    return {
      text: `${profile.name} is based in ${profile.location}. ${profile.about[0]}`,
      sources: [{ label: 'About Minza', href: '#about' }, roleSource(moro)],
    };
  if (/\b(?:education|university|msc|degree|studied|certif\w*)\b/.test(q)) {
    const entries = /certif/.test(q)
      ? journey.filter(({ type }) => type === 'Certifications')
      : education;
    return {
      text: entries
        .map(({ title, institution, period }) => `${title} · ${institution} · ${period}`)
        .join('\n'),
      sources: [{ label: 'Career and education', href: '#journey' }],
    };
  }
  if (/\b(?:programming languages|languages does|technical skills)\b/.test(q)) {
    const languages = ['Python', 'R', 'SQL', 'JavaScript', 'C#'].filter((language) =>
      Object.values(capabilities).some((group) => (group as readonly string[]).includes(language)),
    );
    return {
      text: `The portfolio documents work with ${languages.join(', ')}.`,
      sources: [{ label: 'Explore skills and evidence', href: '#skills' }],
    };
  }
  if (/\bdeep learning\b/.test(q) && !/\bprojects\b/.test(q)) {
    const examples = projects.filter((project) =>
      ['LSTM', 'CNN', 'ANN'].some((model) => project.stack.includes(model)),
    );
    return {
      text: 'Examples include a NumPy LSTM implemented from scratch, a CNN for palm image classification and an artificial neural network investigated with particle swarm optimisation.',
      sources: examples.map(projectSource),
    };
  }

  const aliases: Record<string, string> = {
    nlp: 'natural language processing',
    llm: 'llms',
    generative: 'generative ai',
    retrieval: 'hybrid retrieval',
    backend: 'backend',
    frontend: 'javascript',
    pso: 'pso',
  };
  const known = [
    ...new Set(projects.flatMap((project) => [...project.categories, ...project.stack])),
  ];
  const phrase = (input: string) => ` ${normalise(input)} `;
  const intents = known.filter((term) => phrase(q).includes(phrase(term)));
  for (const word of q.split(' ')) if (aliases[word]) intents.push(aliases[word]);
  const uniqueIntents = [...new Set(intents.map(normalise))];
  const matches = projects
    .map((project) => {
      const fields = [...project.stack, ...project.categories].map(normalise);
      const title = normalise(project.short);
      return {
        project,
        score:
          uniqueIntents.reduce(
            (sum, term) =>
              sum + (fields.some((field) => field === term || field.includes(term + ' ')) ? 2 : 0),
            0,
          ) + (phrase(q).includes(phrase(title)) ? 6 : 0),
      };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  if (matches.length)
    return {
      text: matches.map(({ project }) => `${project.short} — ${project.summary}`).join('\n\n'),
      sources: matches.map(({ project }) => projectSource(project)),
    };
  const role = experience.find(
    (item) =>
      phrase(q).includes(phrase(item.company)) ||
      item.technologies.some((technology) => phrase(q).includes(phrase(technology))),
  );
  return role
    ? { text: `${role.title} at ${role.company}. ${role.summary}`, sources: [roleSource(role)] }
    : unknown;
}
