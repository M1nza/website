import { projects, type Category, type Project, type ProjectTier } from '../content/projects';
import { repositories } from '../content/repositories';

export function normalise(value: string) {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9+#.]+/g, ' ')
    .trim();
}

const aliases = [
  ['SVM', 'Support Vector Machines', 'Support Vector Machine', 'linear SVM'],
  ['LLMs', 'LLM', 'Large Language Models', 'Large Language Model'],
  ['RAG', 'Retrieval Augmented Generation'],
  ['RRF', 'Reciprocal Rank Fusion'],
  ['BM25', 'Sparse Retrieval', 'Lexical Search'],
  ['PSO', 'Particle Swarm Optimisation', 'Particle Swarm Optimization'],
  ['ANN', 'Artificial Neural Network', 'Artificial Neural Networks'],
  ['CNN', 'Convolutional Neural Network', 'Convolutional Neural Networks'],
  ['LSTM', 'Long Short Term Memory'],
  ['LDA', 'Latent Dirichlet Allocation'],
  ['D3.js', 'D3'],
  ['.NET 8', '.NET', 'dotnet', 'WinForms'],
  ['React', 'React.js'],
  ['HTML', 'HTML5'],
  ['scikit-learn', 'sklearn'],
  ['TF-IDF', 'Term Frequency Inverse Document Frequency'],
  ['Excel', 'Microsoft Excel'],
  ['Data Visualisation', 'Data Visualization'],
] as const;

const aliasLookup = new Map<string, readonly string[]>();
for (const group of aliases) for (const name of group) aliasLookup.set(normalise(name), group);

export function canonicalSkill(value: string) {
  return normalise(aliasLookup.get(normalise(value))?.[0] ?? value);
}

export function skillTerms(value: string) {
  return aliasLookup.get(normalise(value)) ?? [value];
}

const searchIndex = new Map(
  projects.map((project) => [
    project.id,
    normalise(
      [
        project.title,
        project.short,
        project.summary,
        project.kind,
        project.tier,
        ...project.categories,
        ...project.stack.flatMap(skillTerms),
        ...(project.source.kind === 'public'
          ? [project.source.repository, repositories[project.source.repository].description]
          : ['private repository']),
      ].join(' '),
    ),
  ]),
);

export function searchProjects(query: string, category?: Category, tier?: ProjectTier) {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  return projects.filter((project) => {
    if (category && !project.categories.includes(category)) return false;
    if (tier && project.tier !== tier) return false;
    return terms.every((term) => searchIndex.get(project.id)?.includes(term));
  });
}

export function relatedProjects(project: Project) {
  const skills = project.stack.map(canonicalSkill);
  return projects
    .filter((candidate) => candidate.id !== project.id)
    .map((candidate) => ({
      candidate,
      weight:
        candidate.categories.filter((item) => project.categories.includes(item)).length * 3 +
        candidate.stack
          .map(canonicalSkill)
          .filter((item) => item !== 'python' && skills.includes(item)).length,
    }))
    .filter(({ weight }) => weight > 0)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}
