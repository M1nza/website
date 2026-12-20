export type CaseSection = { title: string; points: readonly string[] };
export type CaseEvidence = { label: string; path: string } | { label: string; href: string };
export type CaseStudy = {
  contribution: string;
  problem: string;
  flow: {
    title: string;
    note?: string;
    tracks: readonly { label?: string; steps: readonly string[] }[];
  };
  methods: readonly CaseSection[];
  outcome: string;
  limits: string;
  reproduce: string;
  evidence?: readonly CaseEvidence[];
  figure?: { path: string; width: number; height: number; alt: string; caption: string };
};

export const studies: Record<string, CaseStudy> = {
  'healthcare-agentic-intelligence': {
    contribution:
      'Artificial Intelligence internship at Moro Hub. Public case study of professional work.',
    problem:
      'Queries over a private document collection can span several sources, require comparisons or calculations, and still have to respect each user’s document permissions. The application needs to cite the evidence for its answer and handle incomplete evidence safely.',
    flow: {
      title: 'Question to verified answer',
      note: 'Conceptual workflow. The illustration uses public descriptions of the system.',
      tracks: [
        {
          label: 'Answer workflow',
          steps: [
            'User and document scope',
            'Semantic and BM25 retrieval',
            'Reciprocal rank fusion',
            'Reason across sources',
            'Verify evidence and citations',
            'Return a supported answer',
          ],
        },
        {
          label: 'Document lifecycle',
          steps: ['Ingest and index', 'Activate for authorised retrieval', 'Update or remove'],
        },
      ],
    },
    methods: [
      {
        title: 'Hybrid retrieval',
        points: [
          'Qdrant supports retrieval over the collection. Semantic search brings back related meaning, BM25 looks for direct term matches, and reciprocal rank fusion merges the two rankings without comparing their raw scores.',
        ],
      },
      {
        title: 'Reasoning and verification',
        points: [
          'A local language model supports evidence synthesis across documents. Analytical tasks can compare values across sources. Verification checks the output and citations against available evidence before delivery.',
        ],
      },
      {
        title: 'Access, lifecycle and deployment',
        points: [
          'Role-based access scopes the documents available to a user. Lifecycle operations keep retrieval in step with changes to the collection. FastAPI exposes application workflows and Docker packages the on-premises setup with offline inference via Ollama.',
        ],
      },
    ],
    outcome:
      'The internship work included system evaluation and regression testing for document retrieval, evidence handling and response behaviour.',
    limits:
      'The implementation, employer data and internal evaluation are private. The interactive example uses fictional documents and preset answers.',
    reproduce:
      'The synthetic walkthrough on this page can be explored without a model or external service.',
  },
  'cardiovascular-risk': {
    contribution: 'MSc Data Science dissertation at Heriot-Watt University, Dubai.',
    problem:
      'Coronary artery disease diagnosis and heart failure mortality prognosis have different target outcomes. This dissertation asks how well models rank outcomes in each setting, whether estimated probabilities agree with observed frequencies, and what features drive their predictions.',
    flow: {
      title: 'Two datasets, evaluated separately',
      tracks: [
        {
          label: 'Heart failure mortality',
          steps: [
            '299 original records',
            'CTGAN expansion to 999 rows',
            'Stratified 70/15/15 split',
            'Model selection and Platt scaling',
            'Held-out evaluation',
          ],
        },
        {
          label: 'Coronary artery disease',
          steps: [
            '918 heart disease records',
            'Clinical feature engineering',
            'Stratified 70/15/15 split',
            'Model selection',
            'Held-out evaluation',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Training and feature selection',
        points: [
          'The notebooks compare logistic regression, random forest, XGBoost, LightGBM and a multilayer perceptron. Clinical feature engineering and feature selection feed five-fold stratified cross-validation with three repetitions. The mortality XGBoost probabilities are calibrated with Platt scaling on the validation split.',
        ],
      },
      {
        title: 'Evaluation beyond discrimination',
        points: [
          'Bootstrap intervals quantify uncertainty. Decision curves examine utility at different thresholds, and subgroup checks investigate performance variation. SHAP and LIME estimate feature contributions from different perspectives and are compared using top-10 feature-set overlap.',
        ],
      },
    ],
    outcome:
      'The diagnosis model showed stronger discrimination in its own task but produced overconfident probabilities. The mortality model showed modest discrimination despite lower estimated calibration error.',
    limits:
      'Mortality data was augmented before the recorded split. The held-out result cannot establish performance on an untouched independent patient cohort. This work is for research and education and does not support clinical decision-making.',
    reproduce:
      'The public notebooks include saved charts and outputs. A fresh run requires the notebook dependencies and dataset directory configuration. The historical Flask dashboard prototype is outside the public checkout.',
    evidence: [
      { label: 'Evaluation notebook and saved figures', path: 'final.ipynb' },
      { label: 'CTGAN augmentation notebook', path: 'augment.ipynb' },
    ],
    figure: {
      path: 'images/cardiovascular-explanation-agreement.webp',
      width: 1200,
      height: 507,
      alt: 'Two scatter plots compare SHAP and LIME feature importances. The reported Spearman correlation is 0.727 for mortality and 0.776 for diagnosis.',
      caption:
        'Saved figure from the evaluation notebook showing feature-importance correlations. The scatter plots compare explanation methods and show no patient-level predictions.',
    },
  },
  'review-rating-classification': {
    contribution: 'Academic NLP group project at Heriot-Watt University.',
    problem:
      'A model must infer an exact one- to five-star score from text, including cases where language is compatible with several nearby ratings. The experiment compares efficient sparse features and a from-scratch sequence model on the same validation split.',
    flow: {
      title: 'Classical, sequence and topic workflows',
      tracks: [
        {
          label: 'Classical validation',
          steps: [
            'Clean review text',
            'TF-IDF n-grams and 16 linguistic features',
            'Calibrated SVM and LightGBM',
            '60/40 probability blend',
          ],
        },
        {
          label: 'NumPy sequence model',
          steps: [
            'Train-only vocabulary',
            '64-dimensional embeddings',
            '128-unit LSTM',
            'Mean pooling and five-class softmax',
          ],
        },
        {
          label: 'Exploratory topic analysis',
          steps: [
            'Group reviews across ratings',
            'Build document-term counts',
            'Fit LDA and inspect topic terms',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Sparse features and ensemble selection',
        points: [
          'Logistic regression, SGD, calibrated linear SVM and LightGBM establish the classical baselines. A stratified holdout of 20,000 reviews supports feature and blend comparisons. The recorded winning probabilities use a 60% SVM and 40% LightGBM weight.',
        ],
      },
      {
        title: 'From-scratch sequence training',
        points: [
          'The vocabulary cap is 30,000 items and sequences are padded or truncated to 100 tokens. The NumPy implementation trains on a stratified 15,000-review subset for five epochs using Adam and batches of 512. It reports its final validation accuracy separately.',
        ],
      },
      {
        title: 'Unsupervised exploration and submission',
        points: [
          'Latent Dirichlet Allocation identifies themes using word counts and does not supply the rating labels. The submission path can add LSTM probabilities at a fixed weight after training the classical models on all labelled reviews.',
        ],
      },
    ],
    outcome:
      'The sparse classical blend led this validation comparison. Its result applies to the labelled validation split. The separately exported test ratings are predictions for reviews with no known labels in the checkout.',
    limits:
      'The original train and test CSVs are absent. The sequence model used a smaller training subset, so the recorded comparison reflects the original compute budget.',
    reproduce:
      'The notebook retains the feature preparation, model experiments and saved outputs. A rerun needs the source review files, imported packages and NLTK corpora.',
    evidence: [
      { label: 'Full modelling notebook', path: 'final_code_cw2.ipynb' },
      { label: 'Unlabelled test predictions', path: 'submission.csv' },
    ],
  },
  'document-tracker': {
    contribution: 'Academic software development group project at Heriot-Watt University.',
    problem:
      'Publishing activity logs can answer who reads a document and how readers move between documents. The application makes these analyses available from a desktop interface and a command-line interface.',
    flow: {
      title: 'From events to readership evidence',
      tracks: [
        {
          steps: [
            'Line-delimited JSON',
            'Parse and validate each record',
            'Keep accepted events in memory',
            'Summarise activity or rank documents',
            'CLI, Tkinter and exports',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Event processing',
        points: [
          'The program reads JSON one line at a time, validates events and holds accepted records in memory. It aggregates views by country and continent, classifies browser user agents with rules and sums reading time by reader. Matplotlib produces charts for supported summaries.',
        ],
      },
      {
        title: 'Shared-reader ranking',
        points: [
          'For a target document, the program finds its distinct readers. It ranks another document by the size of the intersection between their reader sets. Graphviz DOT exports describe relationships for rendering outside the application. The ranking uses a set operation and requires no model training.',
        ],
      },
    ],
    outcome:
      'The recorded functional checks covered the analytics and interfaces. The public checkout provides two sample event files and the original Python program.',
    limits:
      'The 20 historical cases are not packaged as an automated suite. In-memory storage and user-agent heuristics constrain larger or noisier workloads.',
    reproduce:
      'With Python, Tkinter and Matplotlib installed, the README includes small-sample CLI commands. Graphviz is needed to render exported DOT files.',
    evidence: [
      { label: 'Python CLI and desktop application', path: 'F21_SC_CW2_Group20.py' },
      { label: 'Tiny event sample', path: 'sample_tiny.json' },
      { label: 'Small event sample', path: 'sample_small.json' },
    ],
  },
  'anemia-classification': {
    contribution: 'Academic group research. The project report records the original contributors.',
    problem:
      'This study explores which classifiers can predict anemia-related labels from hematology features and separately from palm images. The two branches use different inputs and evaluation conditions.',
    flow: {
      title: 'Independent tabular and image branches',
      tracks: [
        {
          label: 'Hematology',
          steps: [
            'Numeric measurements',
            'Outlier handling and feature analysis',
            'Stratified 70/30 split',
            'Tabular classifiers and XGBoost',
          ],
        },
        {
          label: 'Palm images',
          steps: [
            'Class-folder images',
            'Image transforms and image-level splits',
            'Baseline CNN and fine-tuned ResNets',
            'Image classification report',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Tabular modelling',
        points: [
          'Preprocessing explores outliers, feature selection and clustering. The classification notebook compares tabular models using stratified cross-validation and evaluates XGBoost on the held-out rows.',
        ],
      },
      {
        title: 'Image classification',
        points: [
          'The image work compares a TensorFlow/Keras convolutional baseline with transfer learning on ResNet architectures. ResNet18 is fine-tuned in PyTorch/torchvision. ResNet50 provides a separate Keras comparison.',
        ],
      },
    ],
    outcome:
      'The notebooks document results for each branch under its own conditions. The ResNet18 value here comes from the saved classification report.',
    limits:
      'The repository includes variants of some base images and uses image-level splitting. Patient-level independence is unverified. There is no joint tabular/image inference model. Research and education use only.',
    reproduce:
      'The tabular notebooks expect Anemia.csv, which is absent. The image notebooks require their own Python environments and an authorised dataset copy with the expected folder layout.',
    evidence: [
      { label: 'Tabular preprocessing', path: 'tabular_models/Preprocess.ipynb' },
      { label: 'Tabular models and metrics', path: 'tabular_models/Models.ipynb' },
      { label: 'Baseline CNN notebook', path: 'image_models/CNN_Base.ipynb' },
      { label: 'ResNet18 notebook and report', path: 'image_models/Resnet18_Finetuned.ipynb' },
      { label: 'ResNet50 notebook', path: 'image_models/Resnet50_Finetuned.ipynb' },
      {
        label: 'Academic group report',
        path: 'CLASSIFICATION OF ANEMIA USING PALM IMAGES AND HEMATOLOGICAL.pdf',
      },
    ],
  },
  'async-api': {
    contribution: 'Backend and frontend integration prototype.',
    problem:
      'A client needs to submit a job, regain control immediately and check completion independently of the initial HTTP request.',
    flow: {
      title: 'Submission and polling lifecycle',
      tracks: [
        {
          label: 'Submit',
          steps: [
            'Streamlit form or API client',
            'POST /upload',
            'Queue FastAPI background task',
            'Return job ID',
          ],
        },
        {
          label: 'Track',
          steps: [
            'GET /status/{job_id}',
            'Read process-local state',
            'Mark processed after the simulated delay',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Keep requests and jobs separate',
        points: [
          'Pydantic validates the submitted JSON. The API records a new job in memory, responds with its identifier and schedules a background task. The Streamlit client polls the status endpoint once per second.',
        ],
      },
    ],
    outcome:
      'The prototype demonstrates the submission, polling and completion loop. The backend simulates document processing with a three-second delay.',
    limits:
      'The process-local store resets on restart and is not shared between workers. The configured frontend targets a separate deployment. The demo provides no persistent queue or document extraction pipeline.',
    reproduce:
      'The repo documents local Uvicorn setup and a JSON payload to try through the FastAPI interactive API documentation.',
    evidence: [
      { label: 'FastAPI endpoints and job store', path: 'main.py' },
      { label: 'Pydantic request and status models', path: 'models.py' },
      { label: 'Streamlit polling client', path: 'app.py' },
    ],
  },
  'particle-swarm-optimisation': {
    contribution: 'Academic group optimisation experiment at Heriot-Watt University.',
    problem:
      'The regression task estimates concrete compressive strength from eight input features. The experiment asks how particle swarm parameters and network design affect the error of a NumPy feed-forward model.',
    flow: {
      title: 'Weight search under a fixed budget',
      tracks: [
        {
          steps: [
            'Scale data and create a 70/30 split',
            'Encode weights and biases as particles',
            'Score training mean squared error',
            'Update personal and neighbourhood bests',
            'Evaluate selected parameters on test data',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Optimisation and experiments',
        points: [
          'Each particle represents a complete candidate network. Iterations use personal and neighbourhood bests to update candidates. The experiments vary layer widths, activation functions, boundary handling and PSO coefficients, and trade particle count against iteration count under a fixed allocation.',
        ],
      },
    ],
    outcome:
      'The notebook compares alternative architectures and optimisation settings. The metrics shown are from one selected historical regression run.',
    limits:
      'The scaler was fitted before splitting. Several comparisons reuse the same test split, and the work does not establish an advantage over gradient-based training.',
    reproduce:
      'Open the Jupyter notebook beside the included concrete dataset. The notebook offers a single training run and a longer multi-run experiment.',
    evidence: [
      { label: 'Optimisation notebook and saved results', path: 'F21BC_Group22.ipynb' },
      { label: 'Concrete feature data', path: 'concrete_data.csv' },
    ],
  },
  'road-safety': {
    contribution: 'Academic group data visualisation project at Heriot-Watt University.',
    problem:
      'Explore severity, lighting, speed zones and timing across records whose units are crashes, people and vehicles.',
    flow: {
      title: 'Three tables, one crash key',
      tracks: [
        {
          steps: [
            'Accident, Person and Vehicle CSVs',
            'pandas cleaning and severity mapping',
            'Join on ACCIDENT_NO',
            'D3.js interactive views',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Prepare data for the browser',
        points: [
          'The preprocessing script drops duplicate rows, derives time fields and maps raw severity codes to readable labels. The D3 app joins processed tables on ACCIDENT_NO and renders the data story. The exploratory notebook examines the source relationships and temporal patterns.',
        ],
      },
    ],
    outcome:
      'A browser-based way to inspect linked road crash records and compare severity by conditions.',
    limits:
      'The inputs are not bundled. Charts provide descriptive comparisons, and row counts across the tables represent different units.',
    reproduce:
      'Download the Victorian Department of Transport and Planning source data and follow the README’s local preview layout. The HTML expects the assets and processed CSVs in specific folders.',
    evidence: [
      { label: 'Data preparation script', path: 'preprocess.py' },
      { label: 'D3 implementation', path: 'main.js' },
      { label: 'Exploratory notebook', path: 'Finaleda.ipynb' },
      {
        label: 'Victoria Road Crash Data',
        href: 'https://opendata.transport.vic.gov.au/dataset/victoria-road-crash-data',
      },
    ],
  },
  'tesla-public-opinion': {
    contribution: 'Academic NLP analysis of public discussions.',
    problem:
      'Explore how public commenters discuss workplace topics and which themes appear across sentiment groups.',
    flow: {
      title: 'From public comments to exploratory topics',
      tracks: [
        {
          steps: [
            'Collect through YouTube Data API v3',
            'Filter relevance and minimum length',
            'Assign VADER and TextBlob pseudo-labels',
            'Compare sparse-text classifiers',
            'Explore LDA topics by group',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Label and evaluate',
        points: [
          'VADER and TextBlob generate positive, negative and neutral labels heuristically. Naive Bayes, logistic regression, linear SVM and random forest are compared using unigram, bigram, trigram and TF-IDF features. LDA groups recurring words separately from the classifier.',
        ],
      },
    ],
    outcome:
      'The saved linear SVM run agreed moderately with the heuristic labels and did not retrieve neutral cases in its recorded held-out set.',
    limits:
      'The labels are heuristic and commenter employment is unverified. The sample cannot represent the views of the Tesla workforce.',
    reproduce:
      'The notebook includes saved traces. Re-collecting comments requires a YouTube Data API credential and may produce a different sample.',
    evidence: [
      { label: 'Sentiment and topic notebook', path: 'CW1-Group15-ATA - Copy.ipynb' },
      { label: 'Python dependencies', path: 'requirements.txt' },
    ],
  },
  autoweave: {
    contribution:
      'Related to full-stack software development during the Regional Technologies internship.',
    problem:
      'Users, experts and shop operators need different interfaces for design requests, materials, review and fulfilment.',
    flow: {
      title: 'Public client and template layers',
      tracks: [
        {
          label: 'Customer',
          steps: [
            'Flutter sign-in and navigation',
            'Submit and view design requests',
            'Call separate HTTP service',
          ],
        },
        {
          label: 'Expert and shop',
          steps: [
            'Django-compatible templates',
            'Design and material review',
            'Shop and feedback screens',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Role-specific interfaces',
        points: [
          'The Flutter code contains app entry points and HTTP request flows for design and feedback features. Server-rendered template fragments capture how expert and shop tasks were presented.',
        ],
      },
    ],
    outcome:
      'The public checkout illustrates the client and template layers of the wider custom car design application.',
    limits:
      'The complete Flutter manifest, Django services, database schema, payment handling and inference implementation are outside this checkout.',
    reproduce:
      'Inspect the Flutter screens and template structure directly. The static entry page offers a layout preview. A working end-to-end flow requires separate components.',
    evidence: [
      { label: 'Flutter entry point', path: 'main.dart' },
      { label: 'Design request screen', path: 'adddesigns.dart' },
      { label: 'Expert UI template', path: 'Expert/Expert home.html' },
      { label: 'Shop UI template', path: 'Shop/index.html' },
    ],
  },
  'invoice-parser': {
    contribution: 'Python document-processing utility.',
    problem:
      'Extract a small, predictable set of invoice fields without manually reading every page.',
    flow: {
      title: 'PDF to structured fields',
      tracks: [
        {
          steps: [
            'Upload text-based PDF',
            'Read the text layer with PyMuPDF',
            'Match labels and euro amounts',
            'Return structured JSON',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Rules by field',
        points: [
          'A regular expression locates the token following Invoice No. The parser normalises a German-formatted date and extracts the last matching euro amount as the total. Missing values are reported as Not Found.',
        ],
      },
    ],
    outcome:
      'Streamlit displays the invoice number, date and total as JSON after a text-layer upload.',
    limits:
      'Scanned documents require OCR beforehand. Different labels or layouts can defeat the regex rules, and the final amount on a page may be different from the invoice total.',
    reproduce:
      'Use a non-sensitive text-based test PDF with the fields shown in the README and run the Streamlit script.',
    evidence: [
      { label: 'Upload interface and PDF handling', path: 'app.py' },
      { label: 'Field extraction functions', path: 'utils.py' },
    ],
  },
  'simple-web-browser': {
    contribution: 'Windows desktop application exercise.',
    problem:
      'Explore how a desktop application can fetch HTML, parse navigation targets and remember user preferences.',
    flow: {
      title: 'Desktop request and storage flow',
      tracks: [
        {
          steps: [
            'Local sign-in or registration',
            'Async HttpClient request',
            'Inspect response and parse HTML',
            'Store per-user navigation in SQLite',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Local browsing tools',
        points: [
          'The WinForms client targets .NET 8 Windows. Html Agility Pack parses HTML, while SQLite persists bookmarks, history and homepage preferences for local users.',
        ],
      },
    ],
    outcome:
      'The application demonstrates request handling, HTML inspection, local authentication and user-specific browsing state.',
    limits:
      'This exercise does not implement a modern browser engine, isolated web execution or hardened authentication.',
    reproduce:
      'Follow the .NET 8 Windows build commands in the repository. Use disposable local account credentials.',
    evidence: [
      { label: 'WinForms request and display logic', path: 'Form1.cs' },
      { label: 'SQLite layer', path: 'Database.cs' },
      { label: '.NET 8 project configuration', path: 'WinFormsApp1.csproj' },
    ],
  },
  'statistical-analysis-r': {
    contribution: 'Academic statistical modelling and simulation.',
    problem:
      'Estimate household water consumption under a fixed-shape Gamma model and study the variability of two sample statistics.',
    flow: {
      title: 'From consumption values to simulations',
      tracks: [
        {
          steps: [
            'Read headerless consumption data',
            'Fix Gamma shape at four',
            'Estimate scale and uncertainty',
            'Simulate means and medians',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Model and quantify uncertainty',
        points: [
          'The script estimates scale by maximum likelihood and the method of moments. Fisher information gives the standard error for an approximate 90% confidence interval. A fixed random seed supports Monte Carlo replication.',
        ],
      },
    ],
    outcome:
      'The script produces descriptive plots, estimates and reference distributions for the sample mean and median.',
    limits:
      'The results depend on the fixed-shape Gamma assumption and the bundled data. The analysis does not compare alternative distribution families.',
    reproduce: 'Run analysis.r with base R in the directory containing hwcData.csv.',
    evidence: [
      { label: 'R simulation and analysis', path: 'analysis.r' },
      { label: 'Household consumption data', path: 'hwcData.csv' },
    ],
  },
  'portfolio-website': {
    contribution: 'Personal portfolio and frontend engineering project.',
    problem:
      'Connect professional experience and technical skills to evidence that a recruiter or engineer can inspect quickly.',
    flow: {
      title: 'Static delivery architecture',
      tracks: [
        {
          steps: [
            'Typed portfolio content',
            'Vite client and build-time renders',
            'Static project HTML and metadata',
            'React hydration on GitHub Pages',
            'Lazy case study and assistant features',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Progressive delivery',
        points: [
          'The project catalogue and case studies are generated from reviewed sources. Search, themes and browser navigation run locally. Vitest, React Testing Library and Playwright cover the content and interfaces, and axe checks accessibility.',
        ],
      },
    ],
    outcome:
      'The live site includes a complete project catalogue, verified source links, shareable case studies, a résumé and a rules-based Q&A assistant.',
    limits:
      'The assistant answers from the portfolio. Legacy hash URLs share homepage metadata with crawlers. Static case-study URLs provide individual metadata.',
    reproduce:
      'Use the Node setup and verification commands in the repository. The existing GitHub Actions workflow deploys the output to Pages.',
    evidence: [
      { label: 'Build-time rendering', path: 'src/prerender.tsx' },
      { label: 'Portfolio Q&A logic', path: 'src/features/answers.ts' },
      { label: 'Browser regression tests', path: 'tests/site.spec.ts' },
      { label: 'GitHub Pages workflow', path: '.github/workflows/pages.yml' },
    ],
  },
  'stackoverflow-tag-analyzer': {
    contribution: 'Small Python analytics tool.',
    problem:
      'Inspect a current sample of question engagement and vocabulary for a single Stack Overflow tag.',
    flow: {
      title: 'One tag query',
      tracks: [
        {
          steps: [
            'Request latest tagged questions',
            'Collect scores, views and answers',
            'Clean title words',
            'Rank the 15 most frequent terms',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Title-level analysis',
        points: [
          'The public Stack Exchange API returns up to 50 recent questions. A title-word filter retains alphabetic words of at least four characters and drops common stop words before plotting counts with Matplotlib.',
        ],
      },
    ],
    outcome:
      'The dashboard shows a word frequency chart alongside a table of the returned questions.',
    limits:
      'Results describe one response and depend on service availability and quota. Short technical abbreviations are filtered out.',
    reproduce:
      'Install the listed dependencies and run the Streamlit entry point with an example tag.',
    evidence: [{ label: 'Dashboard and API integration', path: 'app.py' }],
  },
  'smart-commute-dubai': {
    contribution: 'Data analytics and spreadsheet export prototype.',
    problem:
      'Compare approximate commuting costs and feasibility for sample residential areas around an office location.',
    flow: {
      title: 'Coordinate-based estimates',
      tracks: [
        {
          steps: [
            'Read area and mode assumptions from SQLite',
            'Compute Haversine distance',
            'Estimate cost and shift arrival',
            'Sort and export to Excel',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Fixed travel assumptions',
        points: [
          'Estimated time uses the mode’s fixed speed, and cost assumes two one-way trips per day over 22 workdays. The first compatible mode is retained per area. The program sorts by distance and then average rent.',
        ],
      },
    ],
    outcome:
      'The included example location and 09:00 shift produce an Excel report using the seeded database.',
    limits:
      'Distances are straight-line estimates. The prototype does not use live routes, schedules or fares, and the departure column records the configured start time.',
    reproduce:
      'Seed a fresh SQLite database with the included SQL, then run analyzer.py from the checkout.',
    evidence: [
      { label: 'Distance and Excel export logic', path: 'analyzer.py' },
      { label: 'SQLite schema and sample inputs', path: 'smart_commute.sql' },
    ],
  },
  'bike-buyer-dashboard': {
    contribution: 'Spreadsheet data preparation and visualisation.',
    problem:
      'Make a bike buyer dataset easier to explore using a prepared worksheet and pivot-driven summaries.',
    flow: {
      title: 'Workbook structure',
      tracks: [
        {
          steps: ['Source worksheet', 'Prepared working sheet', 'Pivot summaries', 'Excel dashboard'],
        },
      ],
    },
    methods: [
      {
        title: 'Prepare categories for exploration',
        points: [
          'The source sheet has 1,026 populated rows. The working sheet has 1,000 rows and includes a derived age-bracket field. Three pivot summaries feed charts and filtering in Excel.',
        ],
      },
    ],
    outcome:
      'The workbook preserves source and prepared sheets and provides a purchase-pattern dashboard.',
    limits:
      'There is no script recording individual cleaning decisions, and the dashboard describes this dataset.',
    reproduce: 'Open the workbook in desktop Excel to inspect the pivots and slicers.',
    evidence: [{ label: 'Original Excel workbook', path: 'bikebuyer.xlsx' }],
  },
  'reddit-engagement': {
    contribution: 'Streamlit API exploration prototype.',
    problem: 'Display a compact engagement snapshot for recent posts in a subreddit.',
    flow: {
      title: 'Subreddit lookup',
      tracks: [
        {
          steps: [
            'Select a subreddit',
            'Request recent posts via Pushshift',
            'Build engagement table',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Shape the response',
        points: [
          'The app requests up to 100 posts, loads the response into pandas and shows the post title, score and comment count.',
        ],
      },
    ],
    outcome: 'An engagement table for the returned posts.',
    limits:
      'The public checkout contains no keyword-counting or charting feature. Pushshift availability and access determine whether the request returns data.',
    reproduce: 'Run the Streamlit app with the listed dependencies where the endpoint is available.',
    evidence: [{ label: 'Engagement explorer implementation', path: 'app.py' }],
  },
  'study-time-regression': {
    contribution: 'Introductory Jupyter regression exercise.',
    problem: 'Practise examining whether sample study hours and grades move together.',
    flow: {
      title: 'Exploration and fit',
      tracks: [
        {
          steps: [
            'Load sample grades',
            'Drop incomplete rows',
            'Plot and normalise for exploration',
            'Fit a linear regression on the original scale',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Fit and inspect',
        points: [
          'The notebook uses pandas and Matplotlib to explore the sample, a separate min–max comparison view, and scipy.stats.linregress for the linear fit. A final cell illustrates prediction using fixed coefficients.',
        ],
      },
    ],
    outcome: 'The notebook shows the fitted line and simple residual calculations on the sample.',
    limits:
      'The exercise does not establish out-of-sample accuracy or suitability for student decisions.',
    reproduce: 'Replace the older raw URL in the data-loading cell with the included grades.csv.',
    evidence: [
      { label: 'Regression notebook', path: 'student_data.ipynb' },
      { label: 'Bundled sample CSV', path: 'grades.csv' },
    ],
  },
  'earlier-static-portfolio': {
    contribution: 'Earlier personal frontend work.',
    problem: 'Present projects, skills, education and ways to connect in a multi-page site.',
    flow: {
      title: 'Static page structure',
      tracks: [
        {
          steps: [
            'HTML entry and navigation',
            'Page-specific sections',
            'Bootstrap layout and styles',
          ],
        },
      ],
    },
    methods: [
      {
        title: 'Build with static pages',
        points: [
          'HTML pages are styled individually and use Bootstrap 4 for responsive layout and navigation. Frontend libraries and fonts are loaded through the configured CDNs.',
        ],
      },
    ],
    outcome:
      'A snapshot of the earlier site’s frontend. The current portfolio uses React, TypeScript and a separate project repository.',
    limits:
      'Some image and contact references are placeholders or external to this checkout. No live deployment is listed.',
    reproduce:
      'Serve the repository directory with a static file server or open the HTML entry point.',
    evidence: [
      { label: 'Legacy homepage', path: 'index.html' },
      { label: 'Legacy project page', path: 'Project.html' },
      { label: 'Legacy stylesheet', path: 'style.css' },
    ],
  },
};
