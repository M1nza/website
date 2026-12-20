import { experience } from './journey';
import { projects, type Project } from './projects';
import { canonicalSkill } from '../features/catalogue';

export const capabilities = {
  'AI systems': [
    'Agentic AI',
    'LLMs',
    'RAG',
    'Hybrid Retrieval',
    'Semantic Search',
    'BM25',
    'RRF',
    'Qdrant',
    'Ollama',
    'Automated Verification',
    'AI Governance',
    'Role-based Access Control',
  ],
  'Machine learning': [
    'scikit-learn',
    'XGBoost',
    'LightGBM',
    'SVM',
    'LSTM',
    'CNN',
    'PyTorch',
    'CTGAN',
    'SHAP',
    'LIME',
    'Probability Calibration',
    'Model Evaluation',
    'PSO',
    'Feature Engineering',
  ],
  'Language & analytics': [
    'Python',
    'R',
    'SQL',
    'pandas',
    'NumPy',
    'TF-IDF',
    'LDA',
    'VADER',
    'TextBlob',
    'Statistical Modelling',
    'D3.js',
    'Matplotlib',
    'Graphviz',
    'Excel',
  ],
  'Applications & delivery': [
    'FastAPI',
    'Django',
    'Flutter',
    'React',
    'TypeScript',
    'Streamlit',
    'Tkinter',
    'C#',
    '.NET 8',
    'SQLite',
    'REST APIs',
    'Asynchronous Programming',
    'Docker',
    'GitHub Pages',
  ],
} as const;

export function evidenceFor(skill: string) {
  const key = canonicalSkill(skill);
  return {
    projects: projects.filter((project) =>
      project.stack.some((item) => canonicalSkill(item) === key),
    ),
    roles: experience.filter((role) =>
      role.technologies.some((item) => canonicalSkill(item) === key),
    ),
  };
}

const applications: Record<string, Record<string, string>> = {
  'healthcare-agentic-intelligence': {
    llms: 'Used local language models to synthesise evidence across authorised documents.',
    rag: 'Grounded document answers in retrieved excerpts, then checked claims and citations.',
    bm25: 'Combined term matching with semantic retrieval before merging the rankings.',
    rrf: 'Merged the ranked dense and sparse result lists without relying on comparable raw scores.',
    fastapi: 'Served document and question-answering workflows inside the on-premises application.',
    docker: 'Packaged the application and its supporting services for on-premises delivery.',
  },
  'cardiovascular-risk': {
    shap: 'Compared feature contributions with LIME and measured top-10 feature-set agreement.',
    lime: 'Compared local explanation features with SHAP across the two research tasks.',
    ctgan:
      'Expanded the mortality dataset in a separate augmentation notebook before the recorded split.',
    'probability calibration':
      'Used Platt scaling for mortality predictions and reported error and calibration slope.',
  },
  'review-rating-classification': {
    lstm: 'Implemented the recurrent layer, mean pooling and five-class softmax in NumPy.',
    svm: 'Calibrated linear SVM probabilities for a weighted blend with LightGBM.',
    lda: 'Explored recurring topic terms independently of the supervised rating model.',
  },
  'document-tracker': {
    graphviz:
      'Constructed a DOT representation of document–reader relationships for external rendering.',
    tkinter: 'Exposed the same event analytics engine through a desktop interface.',
  },
  'async-api': {
    fastapi: 'Returned a job ID after JSON validation and exposed a separate status endpoint.',
    'asynchronous programming': 'Separated request acknowledgement from a simulated background job.',
  },
};

export function skillApplication(project: Project, skill: string) {
  return applications[project.id]?.[canonicalSkill(skill)] ?? project.summary;
}
