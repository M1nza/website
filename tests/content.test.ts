import { describe, expect, it } from 'vitest';
import { contactLinks, profile } from '../src/content/profile';
import { resultsFor, formatMetric } from '../src/content/evaluation';
import { featuredProjects, projects, type Project } from '../src/content/projects';
import {
  repositories,
  repositoryFile,
  repositoryNames,
  repositoryUrl,
} from '../src/content/repositories';
import { evidenceFor, skillApplication } from '../src/content/skills';
import { studies } from '../src/content/studies';
import { validateContent } from '../src/content/validate';
import { canonicalSkill, relatedProjects, searchProjects } from '../src/features/catalogue';
import { answerQuestion } from '../src/features/answers';

const publicProjects = projects.filter(({ source }) => source.kind === 'public');
const originalIds = [
  'healthcare-agentic-intelligence',
  'cardiovascular-risk',
  'review-rating-classification',
  'road-safety',
  'tesla-public-opinion',
  'particle-swarm-optimisation',
  'anemia-classification',
  'document-tracker',
  'simple-web-browser',
  'statistical-analysis-r',
  'stackoverflow-tag-analyzer',
  'async-api',
  'invoice-parser',
];

describe('Authoritative portfolio content', () => {
  it('covers the complete audited public project inventory and retains original permalinks', () => {
    expect(validateContent()).toEqual([]);
    expect(projects).toHaveLength(20);
    expect(featuredProjects).toHaveLength(6);
    expect(repositoryNames).toHaveLength(19);
    expect(publicProjects).toHaveLength(19);
    expect(
      publicProjects.map(({ source }) => source.kind === 'public' && source.repository).sort(),
    ).toEqual([...repositoryNames].sort());
    expect(projects.map(({ id }) => id)).toEqual(expect.arrayContaining(originalIds));
    expect(projects.filter(({ source }) => source.kind === 'private').map(({ id }) => id)).toEqual([
      'healthcare-agentic-intelligence',
    ]);
    expect(repositoryNames).not.toContain('M1nza');
    expect(repositoryNames).not.toContain('JAID');
  });

  it('reports unsafe owner configuration and duplicate or unknown repository mappings', () => {
    expect(
      validateContent({
        ...profile,
        github: 'http://localhost',
        resume: '../private.pdf',
        siteUrl: 'javascript:void(0)',
      }),
    ).toHaveLength(3);
    const invalid: Project = { ...projects[1], source: { kind: 'public', repository: 'website' } };
    const errors = validateContent(
      profile,
      projects.map((item) => (item.id === invalid.id ? invalid : item)),
    );
    expect(errors).toEqual(
      expect.arrayContaining([
        'Public repository must be mapped exactly once: Explainable-ai-cardiovascular-risk-prediction.',
        'Public repository must be mapped exactly once: website.',
      ]),
    );
  });

  it('prevents private artefacts, demo URLs and unverified public evidence links', () => {
    const errors = validateContent(
      profile,
      [
        { ...projects[0], demo: { href: 'https://example.org', label: 'Demo' } },
        ...projects.slice(1),
      ],
      {
        ...studies,
        'cardiovascular-risk': {
          ...studies['cardiovascular-risk'],
          evidence: [{ label: 'Missing file', path: 'dashboard.py' }],
        },
      },
    );
    expect(errors).toEqual(
      expect.arrayContaining([
        'Private project may not expose source, demos or assets: healthcare-agentic-intelligence.',
        'Unverified GitHub file for cardiovascular-risk: dashboard.py.',
      ]),
    );
  });

  it('constructs GitHub links from the actual owner, branch and encoded repository paths', () => {
    expect(repositoryUrl('Web-Browser-using-C-')).toBe(
      'https://github.com/M1nza/Web-Browser-using-C-',
    );
    expect(repositoryFile('Tesla-Sentiment-Analysis', 'CW1-Group15-ATA - Copy.ipynb')).toBe(
      'https://github.com/M1nza/Tesla-Sentiment-Analysis/blob/main/CW1-Group15-ATA%20-%20Copy.ipynb',
    );
    expect(repositories.website.branch).toBe('main');
  });

  it('distinguishes the two personal websites and their project collections', () => {
    const live = projects.find(({ id }) => id === 'portfolio-website');
    const older = projects.find(({ id }) => id === 'earlier-static-portfolio');
    expect(live?.source).toEqual({ kind: 'public', repository: 'website' });
    expect(older?.source).toEqual({ kind: 'public', repository: 'Portfolio-Website' });
    expect(live?.demo?.href).toBe(profile.siteUrl);
    expect(older?.demo).toBeUndefined();
    expect(older?.tier).toBe('Earlier work');
  });

  it('hides unconfigured external contact links', () => {
    expect(contactLinks({ ...profile, github: undefined, email: undefined })).toEqual([
      { label: 'LinkedIn', href: profile.linkedIn },
    ]);
  });

  it('connects equivalent terms, projects, roles and skill applications', () => {
    const evidence = evidenceFor('FastAPI');
    expect(evidence.projects.map(({ id }) => id)).toEqual([
      'healthcare-agentic-intelligence',
      'async-api',
    ]);
    expect(evidence.roles.map(({ id }) => id)).toEqual(['moro-hub']);
    expect(evidenceFor('React.js').roles[0].id).toBe('jaid-solutions');
    expect(evidenceFor('Support Vector Machines')).toEqual(evidenceFor('SVM'));
    expect(canonicalSkill('Reciprocal Rank Fusion')).toBe(canonicalSkill('RRF'));
    expect(skillApplication(evidence.projects[1], 'FastAPI')).toMatch(/job ID.*status endpoint/i);
  });

  it('orders related projects without linking to the source project', () => {
    expect(relatedProjects(featuredProjects[0]).map(({ id }) => id)[0]).toBe('async-api');
    for (const project of projects) {
      expect(relatedProjects(project)).not.toContain(project);
      expect(relatedProjects(project).length).toBeGreaterThan(0);
    }
  });
});

describe('Evaluation labels', () => {
  it('keeps the historical clinical measures separate from accuracy', () => {
    const groups = resultsFor('cardiovascular-risk');
    expect(groups[0].kind).toBe('historical held-out');
    expect(groups[0].metrics.map(formatMetric)).toEqual(['0.9312', '0.6423']);
    expect(groups[1].metrics.map(formatMetric)).toEqual([
      '0.0081',
      '0.0886',
      '1.22',
      '4.13',
      '0.8182',
    ]);
    expect(studies['cardiovascular-risk'].limits).toMatch(/augmented before.*untouched independent/s);
  });

  it('records the classical 60/40 blend and separate sequence-model validation results', () => {
    const group = resultsFor('review-rating-classification').find(
      ({ kind }) => kind === 'historical validation',
    )!;
    expect(group.metrics.map(formatMetric)).toEqual(['67.90%', '67.15%', '67.14%', '59.57%']);
    expect(group.note).toContain('60% calibrated linear SVM and 40% LightGBM');
    expect(
      resultsFor('review-rating-classification').flatMap(({ metrics }) =>
        metrics.map(({ label }) => label),
      ),
    ).toContain('Unlabelled test reviews');
  });

  it('keeps image and tabular test metrics in independent result cohorts', () => {
    const [tabular, image] = resultsFor('anemia-classification');
    expect(tabular.title).toBe('Hematology branch');
    expect(image.title).toBe('Palm image branch');
    expect(tabular.metrics.map(formatMetric)).toContain('99.89%');
    expect(image.metrics.map(formatMetric)).toEqual(['86.73%', '93%']);
    expect(studies['anemia-classification'].limits).toContain(
      'Patient-level independence is unverified',
    );
  });
});

describe('Project discovery', () => {
  it.each([
    ['fastapi', ['healthcare-agentic-intelligence', 'async-api']],
    ['ROAD SAFETY', ['road-safety']],
    ['document streamlit', ['async-api', 'invoice-parser']],
    ['Intelligent-Invoice-Parser', ['invoice-parser']],
    ['Haversine', ['smart-commute-dubai']],
    ['PARTICLE SWARM OPTIMIZATION', ['particle-swarm-optimisation']],
    ['dotnet', ['simple-web-browser']],
    ['no match can exist', []],
  ])('searches titles, tech, categories and repository names for %s', (query, ids) => {
    expect(searchProjects(query).map(({ id }) => id)).toEqual(ids);
  });
  it('combines category, collection and search', () => {
    expect(
      searchProjects('FastAPI', 'Agentic AI & LLM Systems', 'Featured').map(({ id }) => id),
    ).toEqual(['healthcare-agentic-intelligence']);
    expect(searchProjects('FastAPI', 'Computer Vision')).toEqual([]);
    expect(searchProjects('', undefined, 'Earlier work')).toHaveLength(6);
    expect(
      searchProjects('Excel', 'Data Science & Analytics', 'Earlier work').map(({ id }) => id),
    ).toEqual(['smart-commute-dubai', 'bike-buyer-dashboard']);
  });
});

describe('Local assistant', () => {
  it.each([
    ['Who is Minza?', 'Heriot-Watt', '#about'],
    ['What AI experience does she have?', 'hybrid retrieval', '#moro-hub'],
    ['Has she worked with LLMs?', 'role-based access', '#moro-hub'],
    ['Does she know RAG?', 'Moro Hub', '#moro-hub'],
    ['What is her strongest project?', 'private', '#project/healthcare-agentic-intelligence'],
    ['What was her dissertation ROC-AUC?', '0.9312', '#project/cardiovascular-risk'],
    ['Has she implemented deep learning models?', 'NumPy LSTM', '#project/anemia-classification'],
    ['Has she done full-stack work?', 'Django', '#regional-technologies'],
    ['What programming languages does she know?', 'C#', '#skills'],
    [
      'What projects involve Python?',
      'Healthcare Agentic Intelligence',
      '#project/healthcare-agentic-intelligence',
    ],
    ['Does she know FastAPI?', 'FastAPI', '#project/async-api'],
    ['Which projects use NLP?', 'Customer Review', '#project/review-rating-classification'],
    [
      'What machine learning results has she achieved?',
      '67.90%',
      '#project/review-rating-classification',
    ],
    [
      'Show me your NLP project.',
      'classical SVM/LightGBM',
      'https://github.com/M1nza/NLP-customer-review-rating-classification',
    ],
    ['What was the validation accuracy?', '60%', '#project/review-rating-classification'],
    [
      'Did the review rating project report test accuracy?',
      'unlabelled',
      '#project/review-rating-classification',
    ],
    [
      'What are the limits of anemia classification?',
      'Patient-level independence',
      '#project/anemia-classification',
    ],
    ['How can I contact her?', 'LinkedIn', '#contact'],
    ['Where is her resume?', 'download', '#resume'],
    ['Where can I find her GitHub?', 'profile', profile.github!],
    [
      'Which certifications has she earned?',
      'Power BI',
      'https://www.coursera.org/account/accomplishments/verify/DTRDJVCQHXGH',
    ],
    ['What is the GitHub link for AutoWeave?', 'Flutter', 'https://github.com/M1nza/AutoWeave'],
  ])('answers %s with context and an authoritative link', (question, evidence, source) => {
    const answer = answerQuestion(question);
    expect(answer.text).toContain(evidence);
    expect(answer.sources.map(({ href }) => href)).toContain(source);
  });

  it('handles ambiguous accuracy questions and out-of-scope requests', () => {
    expect(answerQuestion('What was the accuracy?').text).toContain('Which evaluation');
    expect(answerQuestion('What is the weather tomorrow?').text).toContain('couldn’t find');
    expect(answerQuestion('').sources[0].href).toBe('#catalogue');
  });

  it.each([
    [
      'What was the test accuracy?',
      'anemia-classification',
      'XGBoost test accuracy: 99.89%',
      'anemia-classification',
    ],
    [
      'What was the test accuracy?',
      'review-rating-classification',
      '89,100 test reviews were unlabelled',
      'review-rating-classification',
    ],
    [
      'What was the validation accuracy?',
      'anemia-classification',
      'documented validation accuracy figure is unavailable',
      'anemia-classification',
    ],
    [
      'What was the calibrated SVM validation accuracy?',
      'review-rating-classification',
      '67.15%',
      'review-rating-classification',
    ],
    [
      'What was the dissertation ROC-AUC?',
      'review-rating-classification',
      '0.9312',
      'cardiovascular-risk',
    ],
    [
      'What was the test accuracy?',
      'cardiovascular-risk',
      'documented test accuracy figure is unavailable',
      'cardiovascular-risk',
    ],
  ])('keeps project and split context for %s (%s)', (question, context, evidence, projectId) => {
    const answer = answerQuestion(question, context);
    expect(answer.text).toContain(evidence);
    expect(answer.sources.find((source) => source.projectId)?.projectId).toBe(projectId);
  });

  it('provides no private repository link in a professional case-study answer', () => {
    const answer = answerQuestion('Is Healthcare Agentic Intelligence on GitHub?');
    expect(answer.text).toContain('repository is private');
    expect(answer.sources).toEqual([
      {
        href: '#project/healthcare-agentic-intelligence',
        label: 'Healthcare Agentic Intelligence',
        projectId: 'healthcare-agentic-intelligence',
      },
    ]);
  });
});
