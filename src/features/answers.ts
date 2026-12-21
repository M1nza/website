import { certifications, education, experience } from '../content/journey';
import { formatMetric, resultsFor } from '../content/evaluation';
import { contactLinks, profile } from '../content/profile';
import { featuredProjects, projectHref, projects, type Project } from '../content/projects';
import { repositoryUrl } from '../content/repositories';
import { studies } from '../content/studies';
import { normalise, skillTerms } from './catalogue';

export type Source = { label: string; href: string; projectId?: string };
export type Answer = { text: string; sources: Source[] };

export const prompts = [
  'Show me your NLP project.',
  'What was the dissertation ROC-AUC?',
  'How does the document system verify answers?',
  'Which projects use FastAPI?',
];

const roleSource = (role: (typeof experience)[number]): Source => ({
  label: role.company,
  href: `#${role.id}`,
});
const caseSource = (project: Project): Source => ({
  label: project.short,
  href: projectHref(project.id),
  projectId: project.id,
});
const projectSources = (project: Project): Source[] => [
  caseSource(project),
  ...(project.source.kind === 'public'
    ? [{ label: `${project.short} on GitHub`, href: repositoryUrl(project.source.repository) }]
    : []),
];

const projectAliases: Record<string, RegExp> = {
  'healthcare-agentic-intelligence':
    /\b(?:healthcare agentic|agentic document|document (?:ai|system)|strongest project|hybrid retrieval|evidence verification)\b/,
  'cardiovascular-risk':
    /\b(?:cardiovascular|dissertation|coronary artery|cad diagnosis|heart failure|flask dashboard)\b/,
  'review-rating-classification':
    /\b(?:review rating|rating classification|customer reviews?|google maps|numpy lstm|(?:my|your|her|the) nlp project)\b/,
  'document-tracker':
    /\b(?:document track(?:er|ing)|shared reader|readership|recommendation system)\b/,
  'anemia-classification': /\b(?:anemia|anaemia|palm image|hematology)\b/,
  'particle-swarm-optimisation': /\b(?:particle swarm|pso|concrete (?:strength|compressive))\b/,
  'road-safety': /\b(?:road safety|victoria crashes|crash data)\b/,
  'tesla-public-opinion': /\b(?:tesla|workplace discussions?)\b/,
  'async-api': /\b(?:asynchronous document|document job|async api|background job|job api)\b/,
  autoweave: /\b(?:autoweave|auto weave|car design)\b/,
  'invoice-parser': /\b(?:invoice|pymupdf)\b/,
  'simple-web-browser': /\b(?:simple web browser|windows forms|winforms|browsing history)\b/,
  'statistical-analysis-r':
    /\b(?:water consumption|gamma distribution|statistical (?:analysis|modelling) in r)\b/,
  'portfolio-website':
    /\b(?:current portfolio|portfolio implementation|portfolio source|github pages|website source|website repository)\b/,
  'stackoverflow-tag-analyzer': /\b(?:stack ?overflow|stack exchange)\b/,
  'smart-commute-dubai': /\b(?:commute|haversine)\b/,
  'bike-buyer-dashboard': /\b(?:bike buyer|purchase pattern)\b/,
  'reddit-engagement': /\b(?:reddit|pushshift)\b/,
  'study-time-regression': /\b(?:study (?:time|hours)|grade (?:regression|prediction))\b/,
  'earlier-static-portfolio': /\b(?:earlier portfolio|static portfolio|old (?:site|portfolio))\b/,
};

const unknown: Answer = {
  text: 'I couldn’t find that in Minza’s portfolio. Ask about a named project, technology, result or role.',
  sources: [
    { label: 'Project catalogue', href: '#catalogue' },
    { label: 'Contact', href: '#contact' },
  ],
};

const accuracyQuestion = /\b(?:accuracy|accuracies|accurate)\b/;
const resultQuestion =
  /\b(?:accurac\w*|validation|metrics?|results?|auc|jaccard|calibrat\w*|benchmarks?|tests?|performance|how well)\b/;
const limitationQuestion =
  /\b(?:limits?|limitations?|reproduc\w*|caveats?|external validation|dashboard)\b/;
const designQuestion =
  /\b(?:implementation|architecture|workflow|verify|how (?:does|did) (?:it|this) work)\b/;
const sourceQuestion = /\b(?:repository|repo|readme|source code|github link)\b/;

function getProject(id: string) {
  return projects.find((project) => project.id === id)!;
}

function metricsText(project: Project, groups = resultsFor(project.id)) {
  return groups
    .map(
      (group) =>
        `${group.metrics.map((metric) => `${metric.label}: ${formatMetric(metric)} (${metric.context})`).join('. ')}. ${group.note}`,
    )
    .join('\n\n');
}

function evaluationText(project: Project, query: string) {
  const accuracy = accuracyQuestion.test(query);
  const split = /\bvalidation\b/.test(query)
    ? 'validation'
    : /\btest\b/.test(query) &&
        /\b(?:accurac\w*|results?|scores?|metrics?|performance|auc)\b/.test(query)
      ? 'test'
      : undefined;
  if (project.id === 'review-rating-classification' && split === 'test' && accuracy) {
    return 'The 89,100 test reviews were unlabelled, so the public checkout does not provide test accuracy. The 67.90% result is validation accuracy for the classical SVM and LightGBM blend.';
  }
  const groups = resultsFor(project.id)
    .filter(({ kind }) => {
      if (split === 'validation') return kind === 'historical validation';
      if (split === 'test') return kind === 'historical held-out' || kind === 'historical functional';
      return true;
    })
    .map((group) => ({
      ...group,
      metrics: accuracy
        ? group.metrics.filter(({ label, context }) => accuracyQuestion.test(`${label} ${context}`))
        : group.metrics,
    }))
    .filter(({ metrics }) => metrics.length);
  if (groups.length) return metricsText(project, groups);

  const outcome = studies[project.id].outcome;
  if (!accuracy && !split) return outcome;
  const requested = [split, accuracy ? 'accuracy' : 'result'].filter(Boolean).join(' ');
  return `A documented ${requested} figure is unavailable for ${project.short}. ${outcome}`;
}

function projectAnswer(project: Project, query: string): Answer {
  const study = studies[project.id];
  const text = limitationQuestion.test(query)
    ? `${study.limits} ${study.reproduce}`
    : resultQuestion.test(query)
      ? evaluationText(project, query)
      : /\bhow\b/.test(query) || designQuestion.test(query)
        ? `${project.summary} ${study.methods[0].points[0]}`
        : `${project.summary} ${project.id === 'review-rating-classification' ? 'The classical SVM/LightGBM blend led the validation comparison. The NumPy LSTM was evaluated separately.' : study.outcome}`;
  return {
    text: `${text}${project.source.kind === 'private' ? ' The repository is private. The linked case study describes the work at a public level.' : ''}`,
    sources: projectSources(project),
  };
}

function listResults(items: Project[], label?: string): Answer {
  const selected = items.slice(0, 5);
  return {
    text: `${label ? label + '\n\n' : ''}${selected.map((project) => `${project.short}: ${project.summary}`).join('\n\n')}`,
    sources: [
      ...selected.flatMap(projectSources),
      ...(items.length > selected.length
        ? [{ label: 'Full project catalogue', href: '#catalogue' }]
        : []),
    ],
  };
}

export function answerQuestion(question: string, contextProjectId?: string): Answer {
  const query = normalise(question);
  if (!query) return unknown;

  if (/\b(?:email|contact|reach|linkedin)\b/.test(query)) {
    const contacts = contactLinks().filter(({ label }) => label !== 'GitHub');
    return {
      text: `Minza’s professional contact links are ${contacts.map(({ label }) => label).join(' and ')}.`,
      sources: [{ label: 'Contact options', href: '#contact' }, ...contacts],
    };
  }
  if (/\b(?:resume|cv)\b/.test(query)) {
    return {
      text: 'Open the résumé to preview, download or view the PDF in a new tab.',
      sources: [{ label: 'View résumé', href: '#resume' }],
    };
  }
  if (
    /\b(?:certification|certifications|credentials|certificates|education|university|degree|studied|msc)\b/.test(
      query,
    ) &&
    !/\b(?:dissertation|roc|project)\b/.test(query)
  ) {
    const entries = /certif|credential/.test(query) ? certifications : education;
    return {
      text: entries
        .map(({ title, institution, period }) => `${title} · ${institution} · ${period}`)
        .join('\n\n'),
      sources: [
        { label: 'Education and timeline', href: '#journey' },
        ...entries.flatMap(({ href, title }) => (href ? [{ label: title, href }] : [])),
      ],
    };
  }
  if (
    /\b(?:portfolio url|live site|live portfolio|website link|personal website)\b/.test(query) &&
    profile.siteUrl
  ) {
    return {
      text: 'The portfolio is hosted on GitHub Pages.',
      sources: [
        { label: 'Live portfolio', href: profile.siteUrl },
        ...projectSources(getProject('portfolio-website')),
      ],
    };
  }

  const matched =
    projects.find(
      (project) =>
        project.source.kind === 'public' && query.includes(normalise(project.source.repository)),
    ) ??
    projects.find(
      (project) => projectAliases[project.id]?.test(query) || query === normalise(project.short),
    );

  if (matched) return projectAnswer(matched, query);

  if (
    /\b(?:moro hub|ai experience|artificial intelligence experience|has she worked with llms?|does she know rag)\b/.test(
      query,
    ) &&
    !/\bprojects\b/.test(query)
  ) {
    const role = experience[0];
    return {
      text: `${role.title} at ${role.company}, ${role.period}. ${role.details.join(' ')}`,
      sources: [roleSource(role), caseSource(getProject('healthcare-agentic-intelligence'))],
    };
  }
  if (
    /\b(?:full stack|regional technologies|order flow|jaid solutions)\b/.test(query) &&
    !/\bprojects\b/.test(query)
  ) {
    const role = query.includes('jaid') ? experience[1] : experience[2];
    return {
      text: `${role.title} at ${role.company}. ${role.details.join(' ')}`,
      sources: [roleSource(role), ...(role.project ? projectSources(getProject(role.project)) : [])],
    };
  }
  if (/\b(?:who is minza|about minza|who is she|where.*based|location)\b/.test(query)) {
    return {
      text: `${profile.name} is based in ${profile.location}. ${profile.about[0]}`,
      sources: [{ label: 'About Minza', href: '#about' }],
    };
  }
  const context = projects.find((project) => project.id === contextProjectId);
  if (
    context &&
    (resultQuestion.test(query) ||
      limitationQuestion.test(query) ||
      designQuestion.test(query) ||
      sourceQuestion.test(query))
  ) {
    return projectAnswer(context, query);
  }

  if (/\b(?:roc.?auc|jaccard|calibration|platt scaling)\b/.test(query))
    return projectAnswer(getProject('cardiovascular-risk'), query);

  if (
    /\b(?:github|repositories|repository|source code)\b/.test(query) &&
    !/\b(?:for|uses?|with)\b/.test(query)
  ) {
    return {
      text: 'Minza’s GitHub profile lists her public repositories. The project catalogue links each public project to its own repository.',
      sources: [
        { label: 'Project catalogue', href: '#catalogue' },
        ...(profile.github ? [{ label: 'GitHub profile', href: profile.github }] : []),
      ],
    };
  }

  if (/\bvalidation accuracy\b/.test(query))
    return projectAnswer(getProject('review-rating-classification'), query);
  if (accuracyQuestion.test(query) || /\b(?:results?|test scores?|model performance)\b/.test(query)) {
    const cardio = getProject('cardiovascular-risk');
    const review = getProject('review-rating-classification');
    if (/\bmachine learning results\b/.test(query)) {
      const aucs = resultsFor(cardio.id)[0];
      const blend = resultsFor(review.id).find(({ kind }) => kind === 'historical validation')!
        .metrics[0];
      return {
        text: `The dissertation reported ${aucs.metrics.map((metric) => `${formatMetric(metric)} ${metric.label}`).join(' and ')} on separate held-out tasks. The review project reported ${formatMetric(blend)} validation accuracy for its classical blend, with the test labels unavailable.`,
        sources: [...projectSources(cardio), ...projectSources(review)],
      };
    }
    return {
      text: 'Which evaluation are you looking for? The dissertation reports held-out ROC-AUC, the review model reports validation accuracy and the anemia notebooks report tests on separate datasets.',
      sources: [
        caseSource(cardio),
        caseSource(review),
        caseSource(getProject('anemia-classification')),
      ],
    };
  }
  if (/\b(?:programming languages|languages does|technical skills)\b/.test(query)) {
    return {
      text: 'Projects use Python, R, SQL, JavaScript, TypeScript, C# and Dart. The skill explorer links technologies to specific implementations.',
      sources: [{ label: 'Technical skills', href: '#skills' }],
    };
  }
  if (/\b(?:nlp|natural language processing)\b/.test(query)) {
    return listResults(
      projects.filter(({ categories }) => categories.includes('Natural Language Processing')),
    );
  }
  if (/\b(?:deep learning|neural networks)\b/.test(query)) {
    return listResults([
      getProject('review-rating-classification'),
      getProject('anemia-classification'),
      getProject('particle-swarm-optimisation'),
    ]);
  }
  if (/\b(?:all projects|show projects|showcase|selected work)\b/.test(query)) {
    return listResults(
      [...featuredProjects],
      'Here are selected projects. The catalogue includes the full collection.',
    );
  }

  const phrase = (term: string) => ` ${normalise(term)} `;
  const candidates = projects.filter(({ stack }) =>
    stack.some((skill) => skillTerms(skill).some((name) => phrase(query).includes(phrase(name)))),
  );
  if (candidates.length) return listResults(candidates);
  return unknown;
}
