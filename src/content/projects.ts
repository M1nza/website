import { type RepositoryName } from './repositories';

export const categories = [
  'Agentic AI & LLM Systems',
  'Machine Learning',
  'Natural Language Processing',
  'Computer Vision',
  'Data Science & Analytics',
  'Backend Engineering',
  'Application Development',
] as const;

export type Category = (typeof categories)[number];
export type ProjectTier = 'Featured' | 'Project' | 'Earlier work';
export const projectTiers: readonly ProjectTier[] = ['Featured', 'Project', 'Earlier work'];
export type ProjectVisual = 'retrieval' | 'clinical' | 'language' | 'readership' | 'anemia' | 'jobs';
export type ProjectSource = { kind: 'public'; repository: RepositoryName } | { kind: 'private' };

export type Project = {
  id: string;
  title: string;
  short: string;
  kind: string;
  tier: ProjectTier;
  summary: string;
  categories: readonly Category[];
  stack: readonly string[];
  source: ProjectSource;
  period?: string;
  visual?: ProjectVisual;
  highlight?: string;
  demo?: { href: string; label: string };
};

export const projects: readonly Project[] = [
  {
    id: 'healthcare-agentic-intelligence',
    title: 'Healthcare Agentic Intelligence',
    short: 'Healthcare Agentic Intelligence',
    kind: 'Professional AI engineering',
    tier: 'Featured',
    visual: 'retrieval',
    period: 'Sep–Dec 2026',
    summary:
      'On-premises document intelligence that retrieves authorised evidence, reasons across documents and verifies cited answers.',
    categories: ['Agentic AI & LLM Systems', 'Backend Engineering'],
    stack: [
      'Python',
      'FastAPI',
      'Qdrant',
      'Ollama',
      'Docker',
      'Qwen',
      'RAG',
      'LLMs',
      'Agentic AI',
      'Hybrid Retrieval',
      'Semantic Search',
      'BM25',
      'RRF',
      'AI Governance',
      'Automated Verification',
      'Role-based Access Control',
      'Model Evaluation',
      'pytest',
    ],
    source: { kind: 'private' },
  },
  {
    id: 'cardiovascular-risk',
    title: 'Explainable Machine Learning Models for Cardiovascular Risk Prediction',
    short: 'Explainable Cardiovascular Risk Prediction',
    kind: 'MSc dissertation',
    tier: 'Featured',
    visual: 'clinical',
    highlight: 'cad-auc',
    summary:
      'Explainable ML research that evaluates coronary artery disease diagnosis and heart failure mortality prognosis as distinct tasks.',
    categories: ['Machine Learning', 'Data Science & Analytics'],
    stack: [
      'Python',
      'scikit-learn',
      'XGBoost',
      'LightGBM',
      'CTGAN',
      'SHAP',
      'LIME',
      'Explainable AI',
      'Feature Engineering',
      'Model Evaluation',
      'Probability Calibration',
      'Statistical Modelling',
      'Jupyter Notebook',
    ],
    source: { kind: 'public', repository: 'Explainable-ai-cardiovascular-risk-prediction' },
  },
  {
    id: 'review-rating-classification',
    title: 'NLP Customer Review Rating Classification',
    short: 'Customer Review Rating Classification',
    kind: 'Academic NLP project',
    tier: 'Featured',
    visual: 'language',
    highlight: 'classical-blend',
    summary:
      'Five-class Google Maps review classification using sparse text features, classical models and a separate NumPy LSTM experiment.',
    categories: ['Natural Language Processing', 'Machine Learning'],
    stack: [
      'Python',
      'NumPy',
      'TF-IDF',
      'N-grams',
      'SVM',
      'LightGBM',
      'LSTM',
      'Ensemble Learning',
      'LDA',
      'Text Classification',
      'Topic Modelling',
      'Feature Engineering',
      'Model Evaluation',
      'NLTK',
      'Jupyter Notebook',
    ],
    source: { kind: 'public', repository: 'NLP-customer-review-rating-classification' },
  },
  {
    id: 'document-tracker',
    title: 'Document Tracker Analytics and Recommendation System',
    short: 'Document Tracker Analytics',
    kind: 'Academic software engineering',
    tier: 'Featured',
    visual: 'readership',
    highlight: 'tracker-events',
    summary:
      'A CLI and desktop app for reading-event analytics and recommendations ranked by distinct readers in common.',
    categories: ['Data Science & Analytics', 'Application Development'],
    stack: ['Python', 'Tkinter', 'Matplotlib', 'Graphviz', 'JSON', 'Data Visualisation'],
    source: { kind: 'public', repository: 'Document-tracker-analytics' },
  },
  {
    id: 'anemia-classification',
    title: 'Anemia Classification from Blood Measurements and Palm Images',
    short: 'Anemia Classification',
    kind: 'Academic group research',
    tier: 'Featured',
    visual: 'anemia',
    highlight: 'anemia-rows',
    summary:
      'Separate experiments for hematology classifications and palm image classification, using XGBoost, CNNs and transfer learning.',
    categories: ['Machine Learning', 'Computer Vision'],
    stack: [
      'Python',
      'XGBoost',
      'CNN',
      'Keras',
      'TensorFlow',
      'PyTorch',
      'ResNet',
      'scikit-learn',
      'Feature Engineering',
      'Model Evaluation',
      'Jupyter Notebook',
    ],
    source: {
      kind: 'public',
      repository: 'Anemia-Classification-Using-Hematological-Data-Palm-Images',
    },
  },
  {
    id: 'async-api',
    title: 'Asynchronous Document Job API',
    short: 'Asynchronous Document Job API',
    kind: 'Backend prototype',
    tier: 'Featured',
    visual: 'jobs',
    summary:
      'A FastAPI background-job prototype with immediate job IDs and status polling from a Streamlit client.',
    categories: ['Backend Engineering', 'Application Development'],
    stack: ['Python', 'FastAPI', 'Pydantic', 'REST APIs', 'Asynchronous Programming', 'Streamlit'],
    source: { kind: 'public', repository: 'Async-API-Development' },
  },
  {
    id: 'particle-swarm-optimisation',
    title: 'Neural Network Optimisation with Particle Swarm Optimisation',
    short: 'Neural Network Optimisation with PSO',
    kind: 'Academic optimisation experiment',
    tier: 'Project',
    highlight: 'pso-r2',
    summary:
      'A NumPy neural network fitted by particle swarm optimisation to predict concrete compressive strength from eight features.',
    categories: ['Machine Learning'],
    stack: [
      'Python',
      'NumPy',
      'ANN',
      'PSO',
      'Scikit-learn',
      'Jupyter Notebook',
      'Model Evaluation',
      'Predictive Modelling',
    ],
    source: { kind: 'public', repository: 'ANN-Optimized-with-PSO-for-Prediction' },
  },
  {
    id: 'road-safety',
    title: 'Victoria Road Safety Data Explorer',
    short: 'Victoria Road Safety Data Explorer',
    kind: 'Academic data visualisation',
    tier: 'Project',
    summary:
      'A D3 data story that links Victorian crash, vehicle and person records to explore crash conditions and severity.',
    categories: ['Data Science & Analytics', 'Application Development'],
    stack: ['Python', 'pandas', 'D3.js', 'JavaScript', 'Jupyter Notebook', 'Data Visualisation'],
    source: { kind: 'public', repository: 'Interactive-Road-Safety-Data' },
  },
  {
    id: 'tesla-public-opinion',
    title: 'Tesla Workplace Discussions · YouTube Sentiment Analysis',
    short: 'Tesla Workplace Sentiment Analysis',
    kind: 'Academic NLP research',
    tier: 'Project',
    highlight: 'tesla-sample',
    summary:
      'A YouTube comment study of workplace discussion, using heuristic sentiment labels, classifiers and LDA topics.',
    categories: ['Natural Language Processing', 'Data Science & Analytics'],
    stack: [
      'Python',
      'YouTube Data API',
      'VADER',
      'TextBlob',
      'LDA',
      'Sentiment Analysis',
      'Topic Modelling',
      'TF-IDF',
      'SVM',
      'Jupyter Notebook',
    ],
    source: { kind: 'public', repository: 'Tesla-Sentiment-Analysis' },
  },
  {
    id: 'autoweave',
    title: 'AutoWeave · Custom Car Design Interfaces',
    short: 'AutoWeave',
    kind: 'Full-stack internship project',
    tier: 'Project',
    summary:
      'Flutter client screens and Django-compatible templates for design requests, material review and shop workflows.',
    categories: ['Application Development', 'Backend Engineering'],
    stack: ['Flutter', 'Dart', 'Django', 'HTML', 'CSS', 'REST APIs'],
    source: { kind: 'public', repository: 'AutoWeave' },
  },
  {
    id: 'invoice-parser',
    title: 'Intelligent Invoice Parser',
    short: 'Intelligent Invoice Parser',
    kind: 'Document processing utility',
    tier: 'Project',
    summary:
      'A Streamlit app that turns text-layer invoice PDFs into structured invoice numbers, dates and euro totals.',
    categories: ['Application Development', 'Data Science & Analytics'],
    stack: ['Python', 'PyMuPDF', 'Regex', 'JSON', 'Streamlit'],
    source: { kind: 'public', repository: 'Intelligent-Invoice-Parser' },
  },
  {
    id: 'simple-web-browser',
    title: 'Simple Web Browser · C# and Windows Forms',
    short: 'Simple Web Browser',
    kind: 'Desktop software project',
    tier: 'Project',
    summary:
      'A .NET 8 Windows Forms application with asynchronous HTTP requests, HTML inspection and per-user SQLite browsing history.',
    categories: ['Application Development'],
    stack: [
      'C#',
      '.NET 8',
      'Windows Forms',
      'SQLite',
      'Html Agility Pack',
      'Asynchronous Programming',
    ],
    source: { kind: 'public', repository: 'Web-Browser-using-C-' },
  },
  {
    id: 'statistical-analysis-r',
    title: 'Household Water Consumption · Statistical Modelling in R',
    short: 'Statistical Modelling in R',
    kind: 'Academic statistics',
    tier: 'Project',
    highlight: 'water-replicates',
    summary:
      'A base R analysis of household water consumption using fixed-shape Gamma estimation and Monte Carlo simulation.',
    categories: ['Data Science & Analytics'],
    stack: ['R', 'Statistical Modelling', 'Data Visualisation', 'Monte Carlo Simulation'],
    source: { kind: 'public', repository: 'Statistical-Analysis' },
  },
  {
    id: 'portfolio-website',
    title: 'AI Engineering & Data Science Portfolio',
    short: 'Current Portfolio Website',
    kind: 'Personal website',
    tier: 'Project',
    summary:
      'The React and TypeScript site you are viewing, with pre-rendered case studies, search, accessibility tests and a local assistant.',
    categories: ['Application Development'],
    stack: ['React', 'TypeScript', 'Vite', 'Vitest', 'Playwright', 'axe', 'GitHub Pages'],
    source: { kind: 'public', repository: 'website' },
    demo: { href: 'https://m1nza.github.io/website/', label: 'Live website' },
  },
  {
    id: 'stackoverflow-tag-analyzer',
    title: 'Stack Overflow Tag Analyzer',
    short: 'Stack Overflow Tag Analyzer',
    kind: 'API exploration tool',
    tier: 'Earlier work',
    summary:
      'A Streamlit snapshot of recent questions for one tag, with engagement metrics and a title-word frequency chart.',
    categories: ['Data Science & Analytics', 'Application Development'],
    stack: ['Python', 'Streamlit', 'Matplotlib', 'pandas', 'REST APIs'],
    source: { kind: 'public', repository: 'Stackoverflow-analyzer' },
  },
  {
    id: 'smart-commute-dubai',
    title: 'Smart Commute Dubai',
    short: 'Smart Commute Dubai',
    kind: 'Analytics prototype',
    tier: 'Earlier work',
    summary:
      'A Python and SQLite prototype that estimates commutes from sample Dubai locations and exports ranked options to Excel.',
    categories: ['Data Science & Analytics'],
    stack: ['Python', 'SQLite', 'SQL', 'pandas', 'Excel', 'Haversine distance'],
    source: { kind: 'public', repository: 'Smart-Commute-Dubai' },
  },
  {
    id: 'bike-buyer-dashboard',
    title: 'Bike Buyer Data Cleaning and Dashboard',
    short: 'Bike Buyer Dashboard',
    kind: 'Spreadsheet analysis',
    tier: 'Earlier work',
    summary:
      'An Excel workbook with source records, a prepared analysis sheet, pivot summaries and a purchase-pattern dashboard.',
    categories: ['Data Science & Analytics'],
    stack: ['Excel', 'Data Visualisation'],
    source: { kind: 'public', repository: 'Data-Cleaning-Visualization' },
  },
  {
    id: 'reddit-engagement',
    title: 'Reddit Post Engagement Explorer',
    short: 'Reddit Engagement Explorer',
    kind: 'API exploration prototype',
    tier: 'Earlier work',
    summary:
      'A Streamlit table of recent subreddit post titles, scores and comment counts from a Pushshift response.',
    categories: ['Data Science & Analytics', 'Application Development'],
    stack: ['Python', 'Streamlit', 'pandas', 'REST APIs'],
    source: { kind: 'public', repository: 'Reddit-Keyword-Analyzer' },
  },
  {
    id: 'study-time-regression',
    title: 'Study Time and Grade Regression',
    short: 'Study Time and Grade Regression',
    kind: 'Introductory data science exercise',
    tier: 'Earlier work',
    summary:
      'A Jupyter exercise that explores sample study hours and grades and fits a simple linear regression.',
    categories: ['Machine Learning', 'Data Science & Analytics'],
    stack: ['Python', 'SciPy', 'pandas', 'Matplotlib', 'Jupyter Notebook'],
    source: { kind: 'public', repository: 'Sample-Grade-Prediction' },
  },
  {
    id: 'earlier-static-portfolio',
    title: 'Earlier Static Portfolio',
    short: 'Earlier Static Portfolio',
    kind: 'Earlier frontend work',
    tier: 'Earlier work',
    summary:
      'A multi-page HTML, CSS and Bootstrap portfolio with project, skills, education and contact pages.',
    categories: ['Application Development'],
    stack: ['HTML', 'CSS', 'Bootstrap'],
    source: { kind: 'public', repository: 'Portfolio-Website' },
  },
];

export const featuredProjects = projects.filter(({ tier }) => tier === 'Featured');
export const projectHref = (id: string) => `#project/${id}`;
