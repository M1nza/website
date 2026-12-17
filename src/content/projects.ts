export const categories = [
  'Agentic & Generative AI',
  'Machine & Deep Learning',
  'Natural Language Processing',
  'Computer Vision',
  'Data Science & Analytics',
  'Software Engineering',
  'Backend & Full-Stack',
] as const;
export type Category = (typeof categories)[number];
export type Metric = { value: string; label: string; number?: number };
export type Project = {
  id: string;
  title: string;
  short: string;
  period: string;
  domain: string;
  summary: string;
  categories: Category[];
  stack: string[];
  featured?: 'agentic' | 'clinical' | 'language';
  problem: string;
  approach: string[];
  pipeline: string[];
  outcome: string;
  limits: string;
  contribution?: string;
  metrics?: Metric[];
};

export const projects: Project[] = [
  {
    id: 'healthcare-agentic-intelligence',
    title: 'Healthcare Agentic Intelligence',
    short: 'Healthcare Agentic Intelligence',
    featured: 'agentic',
    period: 'September – December 2026',
    domain: 'Document intelligence',
    categories: ['Agentic & Generative AI', 'Software Engineering', 'Backend & Full-Stack'],
    summary:
      'An on-premises agentic AI system for querying documents, analysing evidence across sources and producing cited answers.',
    stack: [
      'Python',
      'FastAPI',
      'Ollama',
      'Qwen',
      'Qdrant',
      'Docker',
      'BM25',
      'RRF',
      'LLMs',
      'RAG',
      'Agentic AI',
      'Hybrid Retrieval',
      'Semantic Search',
      'AI Governance',
      'Automated Verification',
    ],
    problem:
      'Questions about a document collection can require evidence from several sources, calculations over records and controls over which documents a user may read.',
    approach: [
      'Hybrid retrieval combines semantic search and BM25 results using reciprocal rank fusion.',
      'The reasoning workflow supports multi-document analysis and statistical queries, with source citations and visibility into execution.',
      'Role-based access, document lifecycle management and automated response verification support governance and hallucination mitigation.',
      'FastAPI serves the interactive interface and Ollama provides offline inference.',
    ],
    pipeline: [
      'User question',
      'Access & query processing',
      'Hybrid evidence retrieval',
      'Reasoning & analysis',
      'Evidence verification',
      'Cited response',
    ],
    outcome:
      'Supports interactive document querying, cited answers, statistical analysis and offline inference. The work included model evaluation, performance benchmarking and regression testing.',
    limits:
      'The workflow shown is a simplified conceptual visualisation. The portfolio demonstration uses fictional documents and preset responses. Company documents and implementation details are private.',
    contribution: 'Developed as part of the Artificial Intelligence internship at Moro Hub.',
  },
  {
    id: 'cardiovascular-risk',
    title: 'Explainable Machine Learning Models for Cardiovascular Risk Prediction',
    short: 'Explainable Cardiovascular Risk Prediction',
    featured: 'clinical',
    period: 'January – August 2026',
    domain: 'MSc dissertation research',
    categories: ['Machine & Deep Learning', 'Data Science & Analytics'],
    summary:
      'An MSc dissertation comparing explainable approaches to coronary artery disease diagnosis and heart failure mortality prognosis.',
    stack: [
      'Python',
      'Logistic Regression',
      'Random Forest',
      'XGBoost',
      'LightGBM',
      'Multilayer Perceptron',
      'CTGAN',
      'SHAP',
      'LIME',
      'Flask',
      'Explainable AI',
      'Feature Engineering',
      'Model Evaluation',
      'Scikit-learn',
    ],
    problem:
      'How well can five model families distinguish outcomes in two cardiovascular tasks, and how can calibration and explanations support interpretation?',
    approach: [
      'Benchmarked Logistic Regression, Random Forest, XGBoost, LightGBM and Multilayer Perceptron with repeated stratified cross-validation.',
      'Investigated clinical feature engineering and CTGAN augmentation, then evaluated calibration, statistical validity and clinical utility separately from discrimination.',
      'Compared SHAP and LIME explanations and explored percentile-based risk stratification.',
      'Built an interactive Flask dashboard to explore the original model evaluations and explainability workflow.',
    ],
    pipeline: [
      'Clinical feature engineering',
      'Repeated stratified cross-validation',
      'Discrimination & calibration',
      'SHAP & LIME',
      'Research dashboard',
    ],
    outcome:
      'CAD diagnosis showed stronger discrimination than heart failure mortality prognosis. Synthetic augmentation did not meaningfully improve AUC in the reported work. Calibration and discrimination address different properties of a model.',
    limits:
      'Dissertation research for educational use. External clinical validation is required before any clinical use.',
    metrics: [
      { value: '0.931', label: 'CAD diagnosis ROC-AUC', number: 0.931 },
      { value: '0.642', label: 'Heart failure mortality ROC-AUC', number: 0.642 },
      { value: '0.008', label: 'Heart failure calibrated ECE' },
      { value: '0.818', label: 'SHAP/LIME top-10 Jaccard similarity' },
    ],
    contribution: 'Minza’s MSc Data Science dissertation at Heriot-Watt University, Dubai.',
  },
  {
    id: 'review-rating-classification',
    title: 'NLP-Based Customer Review Rating Classification',
    short: 'Customer Review Rating Classification',
    featured: 'language',
    period: 'March – April 2026',
    domain: 'Natural language processing',
    categories: ['Natural Language Processing', 'Machine & Deep Learning'],
    summary:
      'Five-class rating classification from Google Maps reviews, comparing classical models with a NumPy LSTM and a weighted ensemble.',
    stack: [
      'Python',
      'NumPy',
      'TF-IDF',
      'N-grams',
      'Support Vector Machines',
      'LightGBM',
      'LSTM',
      'Ensemble Learning',
      'LDA',
      'Text Classification',
      'Topic Modelling',
      'Feature Engineering',
    ],
    problem:
      'Predicting an exact rating from review text means distinguishing between neighbouring scores, even when reviews express similar or mixed sentiment.',
    approach: [
      'Preprocessed review text and extracted TF-IDF n-grams and 16 handcrafted linguistic features.',
      'Tuned Support Vector Machines and LightGBM and investigated class imbalance.',
      'Implemented an LSTM from scratch in NumPy and combined model predictions through weighted ensemble learning.',
      'Used Latent Dirichlet Allocation to explore recurring topics independently of the rating predictions.',
    ],
    pipeline: [
      'Review text',
      'TF-IDF n-grams & linguistic features',
      'Classical models and NumPy LSTM',
      'Weighted ensemble',
      'Five rating classes',
    ],
    outcome: 'The final reported ensemble reached 67.9% validation accuracy across five classes.',
    limits:
      'The 89,100 test samples were unlabelled. Validation accuracy applies to the original validation split. The tokeniser below illustrates feature preparation.',
    metrics: [
      { value: '67.9%', label: 'Ensemble validation accuracy' },
      { value: '288,000', label: 'Labelled training reviews', number: 288000 },
      { value: '89,100', label: 'Unlabelled test reviews', number: 89100 },
    ],
  },
  {
    id: 'road-safety',
    title: 'Road Safety Data Application',
    short: 'Road Safety Data Application',
    period: 'February – March 2026',
    domain: 'Road safety',
    categories: ['Data Science & Analytics', 'Software Engineering'],
    summary:
      'An interactive D3 application exploring patterns across three linked road crash datasets.',
    stack: ['Python', 'pandas', 'D3.js', 'JavaScript', 'GitLab', 'Data Visualisation'],
    problem: 'Explore linked crash datasets through a single interactive interface.',
    approach: [
      'Processed and analysed the three datasets with Python and pandas.',
      'Developed a single-page application with D3.js v7 and used GitLab during frontend development.',
    ],
    pipeline: ['Three linked datasets', 'Cleaning & exploratory analysis', 'D3.js visualisations'],
    outcome: 'An interactive application for investigating road safety patterns.',
    limits:
      'The case study describes the analytical workflow. Crash counts and underlying records are unavailable here.',
  },
  {
    id: 'tesla-public-opinion',
    title: 'Tesla Workforce Sentiment and Public Opinion Analysis',
    short: 'Tesla Workforce Public Opinion',
    period: 'January – February 2026',
    domain: 'Public discourse',
    categories: ['Natural Language Processing', 'Data Science & Analytics'],
    summary:
      'Sentiment and topic analysis of public YouTube discussion about Tesla workforce issues.',
    stack: [
      'Python',
      'YouTube Data API',
      'Google Cloud Console',
      'VADER',
      'TextBlob',
      'LDA',
      'pyLDAvis',
      'Sentiment Analysis',
      'Topic Modelling',
    ],
    problem:
      'Identify recurring workforce-related themes in public discussion and examine how comments express sentiment.',
    approach: [
      'Collected YouTube comments through YouTube Data API v3 via Google Cloud Console.',
      'Applied VADER, TextBlob and LDA, then explored results using pyLDAvis, sentiment dashboards and word clouds.',
    ],
    pipeline: ['Public YouTube comments', 'VADER & TextBlob', 'LDA topics', 'Interactive analysis'],
    outcome: 'Visual exploration of public sentiment and recurring workforce themes.',
    limits:
      'Commenter employment was unverified. The study characterises the sampled public discussion.',
  },
  {
    id: 'particle-swarm-optimisation',
    title: 'Neural Network Optimisation Using Particle Swarm Optimization',
    short: 'Neural Network Optimisation with PSO',
    period: 'November – December 2025',
    domain: 'Computational intelligence',
    categories: ['Machine & Deep Learning'],
    summary:
      'An investigation of particle swarm optimisation for neural network regression on real-world data.',
    stack: ['Python', 'ANN', 'PSO', 'Jupyter Notebook', 'Predictive Modelling'],
    problem:
      'Investigate how alternative neural architectures and optimisation strategies affect regression.',
    approach: [
      'Developed an artificial neural network, explored particle swarm optimisation and evaluated alternative architectures and optimisation strategies.',
    ],
    pipeline: [
      'Candidate configurations',
      'Evaluate regression objective',
      'Update individual & swarm bests',
      'Explore new configurations',
    ],
    outcome: 'Compared modelling and optimisation strategies using regression accuracy.',
    limits: 'The diagram illustrates a general PSO process. No performance gain is reported here.',
  },
  {
    id: 'anemia-classification',
    title: 'Anemia Classification Using Hematological Data and Palm Images',
    short: 'Multimodal Anemia Classification',
    period: 'September – November 2025',
    domain: 'Health research',
    categories: ['Machine & Deep Learning', 'Computer Vision'],
    summary:
      'A multimodal research project investigating blood test indicators and CNN-based image classification.',
    stack: ['Python', 'XGBoost', 'CNN', 'Computer Vision', 'Jupyter Notebook'],
    problem:
      'Investigate tabular hematological measurements and palm imagery as inputs for anemia classification research.',
    approach: [
      'Trained XGBoost on more than 15,000 patient records and investigated relevant clinical indicators.',
      'Developed a separate CNN-based image classification model as part of the multimodal approach.',
    ],
    pipeline: [
      'Hematological features → XGBoost',
      'Palm imagery → CNN',
      'Evaluate research approaches',
    ],
    outcome: 'Developed tabular and image classification approaches for exploration.',
    limits: 'Research only. Clinical and non-invasive diagnostic validity have not been established.',
    metrics: [{ value: '15,000+', label: 'Patient records used for XGBoost' }],
  },
  {
    id: 'document-tracker',
    title: 'Document Tracker Analytics and Recommendation System',
    short: 'Document Tracker & Recommendations',
    period: 'October – November 2025',
    domain: 'Document analytics',
    categories: ['Data Science & Analytics', 'Software Engineering'],
    summary:
      'Streaming event analytics and shared-reader recommendations for large document collections.',
    stack: [
      'Python',
      'JSON',
      'Matplotlib',
      'Graphviz',
      'Tkinter',
      'Recommendation Systems',
      'Data Visualisation',
    ],
    problem: 'Analyse readership and suggest related documents from large JSON event logs.',
    approach: [
      'Implemented streaming parsing, record validation, reader profiling and document engagement analytics.',
      'Explored geographic readership and browser usage through charts and relationship networks.',
      'Built reader-overlap recommendations and both command-line and Tkinter interfaces.',
    ],
    pipeline: [
      'JSON events',
      'Streaming parsing & validation',
      'Readership relationships',
      'Shared-reader recommendations',
    ],
    outcome:
      'Processed up to 400,000 event records and passed all 20 documented functional tests. Selected operations took approximately two to five seconds above 100,000 records in the original testing environment.',
    limits:
      'Recommendations are based on shared readership. Timing depends on the operation and original environment.',
    metrics: [
      { value: '400,000', label: 'Maximum event records processed' },
      { value: '20 / 20', label: 'Documented functional tests passed' },
    ],
  },
  {
    id: 'simple-web-browser',
    title: 'Simple Web Browser',
    short: 'Simple Web Browser',
    period: 'September – October 2025',
    domain: 'Desktop software',
    categories: ['Software Engineering'],
    summary:
      'A Windows Forms desktop application for requesting and displaying web content with persistent history and bookmarks.',
    stack: [
      'C#',
      '.NET Framework',
      'Windows Forms',
      'SQLite',
      'System.Net.Http',
      'Html Agility Pack',
    ],
    problem:
      'Explore desktop application state, asynchronous networking and persistence through a small browser project.',
    approach: [
      'Implemented HTTP and HTTPS requests, status handling, basic display and HTML link extraction.',
      'Added a custom homepage, registration, authentication, bookmarks, persistent history and back/forward navigation.',
    ],
    pipeline: [
      'Address or extracted link',
      'Asynchronous HTTP request',
      'Status & content handling',
      'SQLite persistence',
    ],
    outcome: 'A desktop interface combining navigation, networking and local storage.',
    limits:
      'The project handles basic page requests and display. Modern browser engine features are outside its scope.',
  },
  {
    id: 'statistical-analysis-r',
    title: 'Statistical Analysis Using R',
    short: 'Statistical Analysis Using R',
    period: 'September – October 2025',
    domain: 'Household water demand',
    categories: ['Data Science & Analytics'],
    summary: 'Probability modelling, simulation and visualisation of household water consumption.',
    stack: ['R', 'Statistics', 'Statistical Modelling', 'Probability Distributions', 'Simulation'],
    problem: 'Investigate consumption patterns and characterise household water demand.',
    approach: [
      'Fitted probability distributions, estimated parameters and used simulation and visualisation to examine consumption behaviour.',
    ],
    pipeline: [
      'Household consumption data',
      'Distribution fitting',
      'Parameter estimation',
      'Simulation & visualisation',
    ],
    outcome: 'A statistical analysis of consumption and demand patterns.',
    limits:
      'The case study describes the analysis. Numerical estimates and underlying records are unavailable here.',
  },
  {
    id: 'stackoverflow-tag-analyzer',
    title: 'Stack Overflow Tag Analyzer',
    short: 'Stack Overflow Tag Analyzer',
    period: 'May – July 2025',
    domain: 'Developer trends',
    categories: ['Data Science & Analytics', 'Natural Language Processing'],
    summary:
      'An API-backed analysis of developer tags with text preprocessing and interactive visualisations.',
    stack: ['Python', 'Stack Overflow API', 'NLP', 'Data Visualisation'],
    problem: 'Explore the developer technologies represented in Stack Overflow tag data.',
    approach: [
      'Collected data through the Stack Overflow API, applied tokenisation and stopword removal and developed interactive views of tag trends.',
    ],
    pipeline: [
      'Stack Overflow API',
      'Tokenisation & stopword removal',
      'Tag analysis',
      'Interactive visualisations',
    ],
    outcome: 'A tool for exploring tag patterns in collected data.',
    limits:
      'This case study describes the original integration. This site displays no live tag feed.',
  },
  {
    id: 'async-api',
    title: 'Async API Development',
    short: 'Async API Development',
    period: 'April – June 2025',
    domain: 'Document processing',
    categories: ['Backend & Full-Stack', 'Software Engineering'],
    summary: 'A FastAPI and Streamlit document processing workflow with status updates.',
    stack: ['FastAPI', 'Python', 'Streamlit', 'REST APIs', 'Asynchronous Programming', 'Render'],
    problem: 'Keep a document-processing interface responsive while backend work is in progress.',
    approach: [
      'Built an asynchronous REST API for non-blocking document processing.',
      'Integrated a Streamlit frontend with API-driven status updates and deployed backend services on Render.',
    ],
    pipeline: ['Streamlit request', 'FastAPI endpoint', 'Asynchronous processing', 'Status queries'],
    outcome: 'A deployed backend and frontend flow for asynchronous work and progress updates.',
    limits:
      'The original Render deployment is described here. A current live endpoint has not been supplied.',
  },
  {
    id: 'invoice-parser',
    title: 'Intelligent Invoice Parser',
    short: 'Intelligent Invoice Parser',
    period: 'March – May 2025',
    domain: 'Document extraction',
    categories: ['Software Engineering'],
    summary:
      'Rule-based PDF invoice extraction with a Streamlit interface and structured JSON output.',
    stack: ['Python', 'PyMuPDF', 'Regex', 'Streamlit', 'JSON'],
    problem: 'Reduce manual transcription of invoice identifiers, dates and amounts.',
    approach: [
      'Extracted PDF text with PyMuPDF and matched implemented fields with regular expressions.',
      'Built a Streamlit upload interface that returns structured JSON.',
    ],
    pipeline: ['Uploaded PDF', 'PyMuPDF text', 'Regex field extraction', 'JSON output'],
    outcome: 'Automated extraction of invoice numbers, dates, amounts and other implemented fields.',
    limits: 'Extraction relies on readable PDF text and rule coverage across invoice layouts.',
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const projectHref = (id: string) => `#project/${id}`;
