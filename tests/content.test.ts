import { describe, expect, it } from 'vitest';
import { profile, contactLinks } from '../src/content/profile';
import { featuredProjects, projects } from '../src/content/projects';
import { evidenceFor } from '../src/content/skills';
import { relatedProjects, searchProjects, validateContent } from '../src/features/catalogue';
import { answerQuestion } from '../src/features/answers';

describe('Authoritative portfolio content', () => {
  it('validates 13 projects and three distinct flagships', () => {
    expect(validateContent()).toEqual([]);
    expect(projects).toHaveLength(13);
    expect(featuredProjects.map(({ featured }) => featured)).toEqual([
      'agentic',
      'clinical',
      'language',
    ]);
  });
  it('reports unsafe or invalid owner configuration', () => {
    expect(
      validateContent({
        ...profile,
        github: 'http://localhost',
        resume: '../private.pdf',
        projectLinks: { missing: { repository: 'javascript:void(0)' } },
      }),
    ).toHaveLength(4);
  });
  it('hides unconfigured external contact links', () => {
    expect(contactLinks({ ...profile, github: undefined, email: undefined })).toEqual([
      { label: 'LinkedIn', href: profile.linkedIn },
    ]);
  });
  it('connects skills to verified project and role evidence', () => {
    const evidence = evidenceFor('FastAPI');
    expect(evidence.projects.map(({ id }) => id)).toEqual([
      'healthcare-agentic-intelligence',
      'async-api',
    ]);
    expect(evidence.roles.map(({ id }) => id)).toEqual(['moro-hub']);
    expect(evidenceFor('React.js').roles[0].id).toBe('jaid-solutions');
  });
  it('orders related projects without including the source project', () => {
    expect(relatedProjects(featuredProjects[0]).map(({ id }) => id)[0]).toBe('async-api');
    for (const project of projects) expect(relatedProjects(project)).not.toContain(project);
  });
});

describe('Project discovery', () => {
  it.each([
    ['fastapi', ['healthcare-agentic-intelligence', 'async-api']],
    ['ROAD SAFETY', ['road-safety']],
    ['document streamlit', ['async-api', 'invoice-parser']],
    ['no match can exist', []],
  ])('searches titles, technology, domain and descriptions for %s', (query, ids) => {
    expect(searchProjects(query).map(({ id }) => id)).toEqual(ids);
  });
  it('combines category and search', () => {
    expect(searchProjects('FastAPI', 'Agentic & Generative AI').map(({ id }) => id)).toEqual([
      'healthcare-agentic-intelligence',
    ]);
    expect(searchProjects('FastAPI', 'Computer Vision')).toEqual([]);
  });
});

describe('Local assistant', () => {
  it.each([
    ['Who is Minza?', 'Heriot-Watt', '#about'],
    ['What AI experience does she have?', 'hybrid retrieval', '#moro-hub'],
    ['Has she worked with LLMs?', 'role-based access', '#moro-hub'],
    ['Does she know RAG?', 'Moro Hub', '#moro-hub'],
    ['What is her strongest project?', 'on-premises', '#project/healthcare-agentic-intelligence'],
    ['What was her dissertation ROC-AUC?', '0.931', '#project/cardiovascular-risk'],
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
      '67.9%',
      '#project/review-rating-classification',
    ],
    ['How can I contact her?', 'LinkedIn', '#contact'],
    ['Where is her resume?', 'download', '#resume'],
    ['Where can I find her GitHub?', 'profile', profile.github!],
  ])('answers %s with a source', (question, evidence, source) => {
    const answer = answerQuestion(question);
    expect(answer.text).toContain(evidence);
    expect(answer.sources.map(({ href }) => href)).toContain(source);
  });
  it('offers navigation on an unknown question without guessing', () => {
    expect(answerQuestion('What is the weather tomorrow?').text).toContain('couldn’t find');
    expect(answerQuestion('').sources[0].href).toBe('#catalogue');
  });
});
